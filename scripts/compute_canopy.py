#!/usr/bin/env python3
"""
Compute real ward-level tree canopy cover and ~9-year vegetation trend from open satellite COGs:
  1. ESA WorldCover 10m v200 (2021): classes 10 (Tree cover) + 95 (Mangroves) over non-water land.
  2. Sentinel-2 L2A COGs (Element84 Earth Search STAC): same-season post-monsoon (Oct-Dec)
     cloud-masked NDVI >= 0.45 delta between 2017 baseline and latest 2025/2026 imagery.

Writes src/data/canopy.json consumed by src/lib/canopy.ts.
"""

from __future__ import annotations

import concurrent.futures
import json
import os
import pathlib
import sys
from datetime import datetime, timezone

# Speed up remote COG reads over HTTPS
os.environ.setdefault("GDAL_DISABLE_READDIR_ON_OPEN", "EMPTY_DIR")
os.environ.setdefault("CPL_VSIL_CURL_ALLOWED_EXTENSIONS", ".tif")
os.environ.setdefault("GDAL_HTTP_MERGE_CONSECUTIVE_RANGES", "YES")
os.environ.setdefault("CPL_VSIL_CURL_CHUNK_SIZE", "1048576")

import numpy as np
import rasterio
from rasterio.features import geometry_mask
from rasterio.warp import Resampling, reproject
from rasterio.windows import from_bounds
from pyproj import Transformer
import requests
from shapely.geometry import shape, mapping
from shapely.ops import transform as shp_transform, unary_union

ROOT = pathlib.Path(__file__).resolve().parents[1]
GEO_DIR = ROOT / "public" / "geo"
OUT_PATH = ROOT / "src" / "data" / "canopy.json"

STAC_URL = "https://earth-search.aws.element84.com/v1/search"
WC_URL_FMT = "https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_{tile}_Map.tif"

# Same-season post-monsoon scenes per city (cloud-free, matching months between baseline & latest)
CITIES = ["mumbai", "pune", "delhi", "bengaluru"]
NDVI_DENSE_THRESHOLD = 0.45


def worldcover_tile(lon: float, lat: float) -> str:
    lat_sw = int(np.floor(lat / 3.0) * 3)
    lon_sw = int(np.floor(lon / 3.0) * 3)
    ns = f"N{lat_sw:02d}" if lat_sw >= 0 else f"S{abs(lat_sw):02d}"
    ew = f"E{lon_sw:03d}" if lon_sw >= 0 else f"W{abs(lon_sw):03d}"
    return f"{ns}{ew}"


def find_scenes(city_geom, date_ranges: list[str], target_doy: int | None = None) -> list[dict]:
    bbox = list(city_geom.bounds)
    feats: list[dict] = []
    for dt in date_ranges:
        resp = requests.post(
            STAC_URL,
            json={
                "collections": ["sentinel-2-l2a"],
                "bbox": bbox,
                "datetime": dt,
                "query": {"eo:cloud_cover": {"lt": 10}},
                "limit": 40,
                "sortby": [{"field": "properties.eo:cloud_cover", "direction": "asc"}],
            },
            timeout=30,
        )
        resp.raise_for_status()
        for f in resp.json().get("features", []):
            assets = f.get("assets", {})
            if all(assets.get(k, {}).get("href", "").startswith("https://") for k in ("red", "nir", "scl")):
                feats.append(f)

    # Prefer scenes covering >= 99.5% alone, with closest day-of-year (if given) and lowest cloud cover
    def score(f):
        fg = shape(f["geometry"])
        cov = fg.intersection(city_geom).area / city_geom.area
        cloud = float(f["properties"].get("eo:cloud_cover", 100.0))
        doy = datetime.fromisoformat(f["properties"]["datetime"][:10]).timetuple().tm_yday
        doy_diff = abs(doy - target_doy) if target_doy is not None else 0
        single_bonus = 0 if cov >= 0.995 else 1
        return (single_bonus, round(cloud, 1) > 1.0, doy_diff, cloud, -cov)

    feats.sort(key=score)
    picked: list[dict] = []
    rem = city_geom.buffer(0)
    for f in feats:
        fg = shape(f["geometry"])
        if not fg.intersects(rem):
            continue
        inter_area = fg.intersection(rem).area
        if inter_area / city_geom.area < 0.002:
            continue
        picked.append(f)
        rem = rem.difference(fg)
        if rem.area / city_geom.area < 0.001:
            break
    return picked


def read_s2_scene(item: dict, bounds_4326: tuple[float, float, float, float]):
    red_href = item["assets"]["red"]["href"]
    nir_href = item["assets"]["nir"]["href"]
    scl_href = item["assets"]["scl"]["href"]

    def read_band(href: str, crs_out=None, win_bounds=None):
        with rasterio.open(href) as ds:
            tf = Transformer.from_crs("EPSG:4326", ds.crs, always_xy=True)
            minx, miny = tf.transform(bounds_4326[0], bounds_4326[1])
            maxx, maxy = tf.transform(bounds_4326[2], bounds_4326[3])
            # Pad slightly to avoid edge truncation
            pad = 200.0
            win = from_bounds(minx - pad, miny - pad, maxx + pad, maxy + pad, ds.transform)
            win = win.intersection(rasterio.windows.Window(0, 0, ds.width, ds.height)).round_offsets().round_lengths()
            arr = ds.read(1, window=win)
            tr = ds.window_transform(win)
            return arr, tr, ds.crs

    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        f_r = pool.submit(read_band, red_href)
        f_n = pool.submit(read_band, nir_href)
        f_s = pool.submit(read_band, scl_href)
        r_arr, r_tr, r_crs = f_r.result()
        n_arr, _, _ = f_n.result()
        s_arr_20, s_tr, s_crs = f_s.result()

    s_arr = np.zeros_like(r_arr, dtype=np.uint8)
    reproject(
        s_arr_20,
        s_arr,
        src_transform=s_tr,
        src_crs=s_crs,
        dst_transform=r_tr,
        dst_crs=r_crs,
        resampling=Resampling.nearest,
    )

    r = r_arr.astype(np.float32)
    n = n_arr.astype(np.float32)
    # Valid non-cloud, non-shadow, non-water land pixels: SCL 4 (vegetation), 5 (not-vegetated), 7 (unclassified)
    valid_land = (r > 0) & (n > 0) & np.isin(s_arr, [4, 5, 7])
    denom = n + r
    ndvi = np.full(r.shape, np.nan, dtype=np.float32)
    ok = valid_land & (denom > 100.0)
    ndvi[ok] = (n[ok] - r[ok]) / denom[ok]
    return ndvi, r_tr, r_crs


def mosaic_ndvi(scenes: list[dict], bounds_4326: tuple[float, float, float, float]):
    """Load scenes and mosaic onto the first scene's 10m grid (fills NaNs from subsequent scenes)."""
    with concurrent.futures.ThreadPoolExecutor(max_workers=min(4, len(scenes))) as pool:
        loaded = list(pool.map(lambda it: read_s2_scene(it, bounds_4326), scenes))

    base_ndvi, base_tr, base_crs = loaded[0]
    out = base_ndvi.copy()
    for ndvi, tr, crs in loaded[1:]:
        if crs == base_crs and tr == base_tr and ndvi.shape == out.shape:
            fill = np.isnan(out) & np.isfinite(ndvi)
            out[fill] = ndvi[fill]
        else:
            reproj = np.full_like(out, np.nan)
            reproject(
                ndvi,
                reproj,
                src_transform=tr,
                src_crs=crs,
                src_nodata=np.nan,
                dst_transform=base_tr,
                dst_crs=base_crs,
                dst_nodata=np.nan,
                resampling=Resampling.nearest,
            )
            fill = np.isnan(out) & np.isfinite(reproj)
            out[fill] = reproj[fill]
    return out, base_tr, base_crs


def process_city(city_id: str):
    print(f"\n[{city_id}] Reading ward boundaries...")
    geo = json.loads((GEO_DIR / f"{city_id}.json").read_text("utf8"))
    features = geo["features"]
    geoms = [shape(f["geometry"]).buffer(0) for f in features]
    city_geom = unary_union(geoms)
    bounds = city_geom.bounds
    cx, cy = city_geom.centroid.x, city_geom.centroid.y
    tile = worldcover_tile(cx, cy)
    wc_url = WC_URL_FMT.format(tile=tile)

    print(f"[{city_id}] Finding baseline (2017 Oct-Dec) & latest (2025/2026 Oct-Dec) Sentinel-2 scenes...")
    base_scenes = find_scenes(city_geom, ["2017-10-01T00:00:00Z/2017-12-31T23:59:59Z"])
    base_doy = datetime.fromisoformat(base_scenes[0]["properties"]["datetime"][:10]).timetuple().tm_yday
    latest_scenes = find_scenes(
        city_geom,
        ["2025-10-01T00:00:00Z/2025-12-31T23:59:59Z", "2026-10-01T00:00:00Z/2026-12-08T23:59:59Z"],
        target_doy=base_doy,
    )
    print(f"[{city_id}]   baseline: {[s['id'] for s in base_scenes]}")
    print(f"[{city_id}]   latest:   {[s['id'] for s in latest_scenes]}")
    print(f"[{city_id}]   worldcover tile: {tile}")

    def load_wc():
        with rasterio.open(wc_url) as wc:
            win = from_bounds(*bounds, wc.transform).round_offsets().round_lengths()
            return wc.read(1, window=win), wc.window_transform(win)

    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        f_wc = pool.submit(load_wc)
        f_b = pool.submit(mosaic_ndvi, base_scenes, bounds)
        f_l = pool.submit(mosaic_ndvi, latest_scenes, bounds)
        wc_arr, wc_tr = f_wc.result()
        ndvi_base, tr_base, crs_base = f_b.result()
        ndvi_latest, tr_latest, crs_latest = f_l.result()

    tf_base = Transformer.from_crs("EPSG:4326", crs_base, always_xy=True)
    tf_latest = Transformer.from_crs("EPSG:4326", crs_latest, always_xy=True)
    tf_area = Transformer.from_crs("EPSG:4326", crs_latest, always_xy=True)

    ward_results = {}
    for f, geom in zip(features, geoms):
        wid = f["properties"]["id"]
        wmask_wc = geometry_mask([mapping(geom)], out_shape=wc_arr.shape, transform=wc_tr, invert=True)
        wc_vals = wc_arr[wmask_wc]
        # Exclude permanent water (80) from land denominator; count Tree cover (10) + Mangroves (95)
        land_px = (wc_vals > 0) & (wc_vals != 80)
        tree_px = (wc_vals == 10) | (wc_vals == 95)
        canopy_pct = round(float(tree_px.sum() / land_px.sum() * 100.0), 1) if land_px.sum() else 0.0

        geom_area_m2 = shp_transform(tf_area.transform, geom).area
        land_frac = float(land_px.sum() / (wc_vals > 0).sum()) if (wc_vals > 0).sum() else 1.0
        tree_ha = round(geom_area_m2 * land_frac * (canopy_pct / 100.0) / 10000.0, 1)

        g_b = shp_transform(tf_base.transform, geom)
        g_l = shp_transform(tf_latest.transform, geom)
        wm_b = geometry_mask([mapping(g_b)], out_shape=ndvi_base.shape, transform=tr_base, invert=True)
        wm_l = geometry_mask([mapping(g_l)], out_shape=ndvi_latest.shape, transform=tr_latest, invert=True)

        vb = wm_b & np.isfinite(ndvi_base)
        vl = wm_l & np.isfinite(ndvi_latest)
        veg_b = float((ndvi_base[vb] >= NDVI_DENSE_THRESHOLD).mean() * 100.0) if vb.sum() else 0.0
        veg_l = float((ndvi_latest[vl] >= NDVI_DENSE_THRESHOLD).mean() * 100.0) if vl.sum() else 0.0
        delta_pts = round(veg_l - veg_b, 1)

        ward_results[f"{city_id}:{wid}"] = {
            "canopyPct": canopy_pct,
            "canopyChange10y": delta_pts,
            "treeHa": tree_ha,
            "ndviVegBaselinePct": round(veg_b, 1),
            "ndviVegLatestPct": round(veg_l, 1),
        }

    meta = {
        "worldCoverTile": tile,
        "worldCoverYear": 2021,
        "baselineDate": base_scenes[0]["properties"]["datetime"][:10],
        "latestDate": latest_scenes[0]["properties"]["datetime"][:10],
        "baselineScenes": [s["id"] for s in base_scenes],
        "latestScenes": [s["id"] for s in latest_scenes],
    }
    print(f"[{city_id}] Done ({len(ward_results)} wards).")
    return meta, ward_results


def main():
    cities_arg = sys.argv[1:] or CITIES
    out = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "methodology": {
            "canopySource": "ESA WorldCover 10m v200 (2021), Tree cover (10) + Mangroves (95) over land pixels",
            "trendSource": "Sentinel-2 L2A (Element84 Earth Search COGs), cloud-masked post-monsoon NDVI >= 0.45 delta",
        },
        "cities": {},
        "wards": {},
    }
    for cid in cities_arg:
        meta, wards = process_city(cid)
        out["cities"][cid] = meta
        out["wards"].update(wards)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(out, indent=2) + "\n", encoding="utf8")
    print(f"\nWrote {len(out['wards'])} wards to {OUT_PATH}")


if __name__ == "__main__":
    main()
