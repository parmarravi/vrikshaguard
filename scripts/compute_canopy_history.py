#!/usr/bin/env python3
"""
Compute a 10-year annual urban tree canopy series (2016-2026) per ward and per city
using NASA/USGS Landsat 8 & 9 Collection 2 Level-2 (30m) via Microsoft Planetary Computer STAC,
anchored to the ESA WorldCover 10m (2021) tree-cover baseline in src/data/canopy.json.

Writes src/data/canopy-history.json.
"""

from __future__ import annotations

import concurrent.futures
import json
import os
import pathlib
import sys
import threading
import time
from datetime import datetime, timezone

os.environ.setdefault("GDAL_DISABLE_READDIR_ON_OPEN", "EMPTY_DIR")
os.environ.setdefault("CPL_VSIL_CURL_ALLOWED_EXTENSIONS", ".tif")
os.environ.setdefault("GDAL_HTTP_MERGE_CONSECUTIVE_RANGES", "YES")
os.environ.setdefault("CPL_VSIL_CURL_CHUNK_SIZE", "1048576")

import numpy as np
import rasterio
from rasterio.features import geometry_mask
from rasterio.warp import Resampling, reproject
from rasterio.windows import Window, from_bounds
from pyproj import Transformer
import requests
from shapely.geometry import shape, mapping
from shapely.ops import transform as shp_transform, unary_union

ROOT = pathlib.Path(__file__).resolve().parents[1]
GEO_DIR = ROOT / "public" / "geo"
CANOPY_PATH = ROOT / "src" / "data" / "canopy.json"
OUT_PATH = ROOT / "src" / "data" / "canopy-history.json"

PC_STAC = "https://planetarycomputer.microsoft.com/api/stac/v1/search"
PC_SAS = "https://planetarycomputer.microsoft.com/api/sas/v1/token/landsat-c2-l2"

CITIES = ["mumbai", "pune", "delhi", "bengaluru"]
YEARS = list(range(2016, 2026))  # 10 full years: 2016..2025
NDVI_THRESH = 0.42
MAX_SCENES_PER_TILE = 2

_sas_lock = threading.Lock()
_sas_cache = {"token": "", "exp": 0.0}


def get_sas_token() -> str:
    with _sas_lock:
        now = time.time()
        if not _sas_cache["token"] or now >= _sas_cache["exp"] - 120:
            r = requests.get(PC_SAS, timeout=20)
            r.raise_for_status()
            data = r.json()
            _sas_cache["token"] = data["token"]
            _sas_cache["exp"] = now + 600
        return _sas_cache["token"]


def invalidate_sas_token():
    with _sas_lock:
        _sas_cache["exp"] = 0.0


def sign_href(href: str) -> str:
    tok = get_sas_token()
    sep = "&" if "?" in href else "?"
    return f"{href}{sep}{tok}"


def find_year_scenes(city_geom, year: int) -> list[dict]:
    bbox = list(city_geom.bounds)
    # Consistent dry-winter window: Dec of `year` first, then Dec..Jan of `year+1` (clear in Bengaluru too)
    windows = [
        (f"{year}-12-01T00:00:00Z", f"{year}-12-31T23:59:59Z", 20),
        (f"{year}-12-01T00:00:00Z", f"{year + 1}-01-31T23:59:59Z", 20),
        (f"{year}-11-15T00:00:00Z", f"{year + 1}-02-15T23:59:59Z", 25),
    ]
    for start_dt, end_dt, max_cloud in windows:
        r = requests.post(
            PC_STAC,
            json={
                "collections": ["landsat-c2-l2"],
                "bbox": bbox,
                "datetime": f"{start_dt}/{end_dt}",
                "query": {"eo:cloud_cover": {"lt": max_cloud}, "platform": {"in": ["landsat-8", "landsat-9"]}},
                "limit": 30,
            },
            timeout=25,
        )
        r.raise_for_status()
        feats = r.json().get("features", [])
        if not feats:
            continue
        feats.sort(
            key=lambda f: (
                0 if shape(f["geometry"]).intersection(city_geom).area / city_geom.area >= 0.99 else 1,
                round(float(f["properties"].get("eo:cloud_cover", 100.0)), 1),
                -shape(f["geometry"]).intersection(city_geom).area,
            )
        )
        # Check if this window covers the whole city
        picked: list[dict] = []
        rem = city_geom.buffer(0)
        per_wrs: dict[str, int] = {}
        for f in feats:
            fg = shape(f["geometry"])
            wrs = f["id"].split("_")[2] if "_" in f["id"] else f["id"]
            if fg.intersects(rem) and fg.intersection(rem).area / city_geom.area >= 0.005:
                picked.append(f)
                per_wrs[wrs] = per_wrs.get(wrs, 0) + 1
                rem = rem.difference(fg)
        if rem.area / city_geom.area < 0.005:
            # Add at most 1 extra clear scene per WRS path/row for median compositing to suppress haze
            for f in feats:
                if f in picked:
                    continue
                wrs = f["id"].split("_")[2] if "_" in f["id"] else f["id"]
                if per_wrs.get(wrs, 0) < MAX_SCENES_PER_TILE and shape(f["geometry"]).intersection(city_geom).area / city_geom.area >= 0.05:
                    picked.append(f)
                    per_wrs[wrs] = per_wrs.get(wrs, 0) + 1
            return picked
    return []


def read_landsat_scene(item: dict, bounds_4326: tuple[float, float, float, float]):
    def read_band(asset_key: str):
        raw_href = item["assets"][asset_key]["href"]
        for attempt in range(4):
            try:
                href = sign_href(raw_href)
                with rasterio.open(href) as ds:
                    tf = Transformer.from_crs("EPSG:4326", ds.crs, always_xy=True)
                    minx, miny = tf.transform(bounds_4326[0], bounds_4326[1])
                    maxx, maxy = tf.transform(bounds_4326[2], bounds_4326[3])
                    pad = 300.0
                    win = from_bounds(minx - pad, miny - pad, maxx + pad, maxy + pad, ds.transform)
                    win = win.intersection(Window(0, 0, ds.width, ds.height)).round_offsets().round_lengths()
                    return ds.read(1, window=win), ds.window_transform(win), ds.crs
            except Exception:
                invalidate_sas_token()
                if attempt == 3:
                    raise
                time.sleep(2 * (attempt + 1))

    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        fr = pool.submit(read_band, "red")
        fn = pool.submit(read_band, "nir08")
        fq = pool.submit(read_band, "qa_pixel")
        r_raw, tr, crs = fr.result()
        n_raw, _, _ = fn.result()
        qa, _, _ = fq.result()

    # Landsat C2 L2 Surface Reflectance scale=0.0000275, offset=-0.2
    r = r_raw.astype(np.float32) * 0.0000275 - 0.2
    n = n_raw.astype(np.float32) * 0.0000275 - 0.2
    # QA_PIXEL bits: 0=fill, 1=dilated cloud, 2=cirrus, 3=cloud, 4=cloud shadow, 7=water
    valid = (r_raw > 0) & (n_raw > 0) & ((qa & 0b10011111) == 0) & (r > 0.0) & (n > 0.0)
    denom = n + r
    ndvi = np.full(r.shape, np.nan, dtype=np.float32)
    ok = valid & (denom > 0.02)
    ndvi[ok] = (n[ok] - r[ok]) / denom[ok]
    return ndvi, tr, crs


def mosaic_year(scenes: list[dict], bounds_4326: tuple[float, float, float, float]):
    loaded = []
    for sc in scenes:
        try:
            loaded.append(read_landsat_scene(sc, bounds_4326))
        except Exception as exc:
            print(f"    warn: skipping {sc['id']} ({exc})", flush=True)
    if not loaded:
        raise RuntimeError(f"All scenes failed: {[s['id'] for s in scenes]}")
    base_ndvi, base_tr, base_crs = loaded[0]
    stack = [base_ndvi]
    for ndvi, tr, crs in loaded[1:]:
        if crs == base_crs and tr == base_tr and ndvi.shape == base_ndvi.shape:
            stack.append(ndvi)
        else:
            reproj = np.full_like(base_ndvi, np.nan)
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
            stack.append(reproj)
    arr = np.stack(stack, axis=0)
    with np.errstate(all="ignore"):
        out = np.nanmedian(arr, axis=0).astype(np.float32)
    return out, base_tr, base_crs


def process_year(city_id: str, year: int, city_geom, features, geoms):
    scenes = find_year_scenes(city_geom, year)
    ndvi, tr, crs = mosaic_year(scenes, city_geom.bounds)
    tf = Transformer.from_crs("EPSG:4326", crs, always_xy=True)
    veg_by_ward = {}
    for f, geom in zip(features, geoms):
        wid = f["properties"]["id"]
        g_utm = shp_transform(tf.transform, geom)
        wmask = geometry_mask([mapping(g_utm)], out_shape=ndvi.shape, transform=tr, invert=True)
        valid = wmask & np.isfinite(ndvi)
        veg_pct = float((ndvi[valid] >= NDVI_THRESH).mean() * 100.0) if valid.sum() else 0.0
        veg_by_ward[wid] = veg_pct
    date = scenes[0]["properties"]["datetime"][:10]
    scene_ids = [s["id"] for s in scenes]
    print(f"[{city_id}]   {year}: {date} ({len(scene_ids)} scene(s))", flush=True)
    return year, date, scene_ids, veg_by_ward


def process_city(city_id: str, baseline_wards: dict):
    print(f"\n[{city_id}] Computing 2016-2025 (10-year) NASA Landsat series...", flush=True)
    geo = json.loads((GEO_DIR / f"{city_id}.json").read_text("utf8"))
    features = geo["features"]
    geoms = [shape(f["geometry"]).buffer(0) for f in features]
    city_geom = unary_union(geoms)

    year_meta = {}
    veg_table: dict[int, dict[str, float]] = {}

    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
        futs = [pool.submit(process_year, city_id, yr, city_geom, features, geoms) for yr in YEARS]
        for fut in concurrent.futures.as_completed(futs):
            yr, date, sids, veg_by_ward = fut.result()
            year_meta[str(yr)] = {"date": date, "scenes": sids}
            veg_table[yr] = veg_by_ward

    ward_series: dict[str, list[float]] = {}
    for f in features:
        wid = f["properties"]["id"]
        key = f"{city_id}:{wid}"
        base_2021 = float(baseline_wards[key]["canopyPct"])
        ref_veg_2021 = veg_table[2021][wid]
        series = []
        for yr in YEARS:
            val = base_2021 + (veg_table[yr][wid] - ref_veg_2021)
            val = max(0.0, min(100.0, round(val, 1)))
            series.append(val)
        ward_series[key] = series

    city_avg_series = [
        round(sum(ward_series[f"{city_id}:{f['properties']['id']}"][i] for f in features) / len(features), 1)
        for i in range(len(YEARS))
    ]
    print(f"[{city_id}] City avg 2016..2025: {city_avg_series}", flush=True)
    return {
        "years": dict(sorted(year_meta.items())),
        "avgCanopyPct": city_avg_series,
    }, ward_series


def main():
    canopy_data = json.loads(CANOPY_PATH.read_text("utf8"))
    baseline_wards = canopy_data["wards"]
    cities_arg = sys.argv[1:] or CITIES

    out = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "years": YEARS,
        "source": "NASA/USGS Landsat 8 & 9 Collection 2 Level-2 (30m, QA_PIXEL cloud-masked post-monsoon NDVI >= 0.40) anchored to ESA WorldCover 10m (2021)",
        "cities": {},
        "wards": {},
    }

    for cid in cities_arg:
        cmeta, wseries = process_city(cid, baseline_wards)
        out["cities"][cid] = cmeta
        out["wards"].update(wseries)

    OUT_PATH.write_text(json.dumps(out, separators=(",", ":")) + "\n", encoding="utf8")
    print(f"\nWrote {len(out['wards'])} ward 11-year histories to {OUT_PATH}")


if __name__ == "__main__":
    main()
