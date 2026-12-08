"use client";
import "leaflet/dist/leaflet.css";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useState } from "react";
import { MapContainer, GeoJSON, useMap } from "react-leaflet";
import { useRouter } from "next/navigation";
import L from "leaflet";
import { setWorkerUrl } from "maplibre-gl";
import { maplibreGL } from "@maplibre/maplibre-gl-leaflet";
import type { FeatureCollection, Feature, Geometry } from "geojson";
import type { GeoMapProps } from "./GeoMap";

const OPENFREEMAP_STYLE = "https://tiles.openfreemap.org/styles/positron";

type Props = { properties: Record<string, string> };

function OpenFreeMapLayer() {
  const map = useMap();
  useEffect(() => {
    setWorkerUrl("/maplibre-gl-worker.mjs");
    const layer = maplibreGL({ style: OPENFREEMAP_STYLE }).addTo(map);
    return () => {
      if (map.hasLayer(layer)) map.removeLayer(layer);
    };
  }, [map]);
  return null;
}

function Fit({ data, focus, keyProp }: { data: FeatureCollection; focus?: string[]; keyProp: string }) {
  const map = useMap();
  useEffect(() => {
    const feats = focus?.length
      ? data.features.filter((f) => focus.includes((f.properties as Record<string, string>)[keyProp]))
      : data.features;
    if (!feats.length) return;
    const b = L.geoJSON({ type: "FeatureCollection", features: feats } as FeatureCollection).getBounds();
    map.fitBounds(b, { padding: [16, 16] });
  }, [data, focus, keyProp, map]);
  return null;
}

export default function GeoMapInner({
  url, keyProp = "id", colors = {}, defaultColor = "#e7e5e4", hrefBase, focus, highlight, tooltips = {}, height = 460, tiles = true, fadeOthers = true,
}: GeoMapProps) {
  const [data, setData] = useState<FeatureCollection | null>(null);
  const router = useRouter();

  useEffect(() => {
    let live = true;
    fetch(url).then((r) => r.json()).then((d) => live && setData(d));
    return () => { live = false; };
  }, [url]);

  const keyOf = (f?: Feature<Geometry, unknown>) => ((f?.properties as Props["properties"]) ?? {})[keyProp];

  return (
    <div className="relative overflow-hidden rounded-2xl ring-1 ring-stone-200 bg-[#f4f6f2]" style={{ height }}>
      {!data && <div className="absolute inset-0 grid place-items-center text-sm text-stone-500">Loading map…</div>}
      <MapContainer
        center={[22.5, 80]}
        zoom={4}
        minZoom={3}
        zoomSnap={0.25}
        scrollWheelZoom={false}
        attributionControl
        style={{ height: "100%", width: "100%", background: "transparent" }}
      >
        {tiles && <OpenFreeMapLayer />}
        {data && (
          <>
            <GeoJSON
              key={url + (highlight ?? "") + (focus?.join() ?? "")}
              data={data}
              style={(f) => {
                const k = keyOf(f);
                const inFocus = !focus?.length || focus.includes(k);
                const isHi = highlight === k;
                return {
                  color: isHi ? "#052e16" : "#ffffff",
                  weight: isHi ? 3 : 1,
                  fillColor: colors[k] ?? defaultColor,
                  fillOpacity: inFocus ? (tiles ? 0.62 : 0.95) : fadeOthers ? 0.12 : 0.6,
                };
              }}
              onEachFeature={(f, layer) => {
                const k = keyOf(f);
                const p = f.properties as Props["properties"];
                const extra = tooltips[k];
                layer.bindTooltip(`<strong>${p.name}</strong>${extra ? `<br/><span>${extra}</span>` : ""}`, { sticky: true });
                layer.on({
                  mouseover: (e) => (e.target as L.Path).setStyle({ weight: 2.5, color: "#14532d" }),
                  mouseout: (e) => (e.target as L.Path).setStyle({ weight: highlight === k ? 3 : 1, color: highlight === k ? "#052e16" : "#ffffff" }),
                  click: () => hrefBase && router.push(hrefBase + k),
                });
              }}
            />
            <Fit data={data} focus={focus} keyProp={keyProp} />
          </>
        )}
      </MapContainer>
    </div>
  );
}
