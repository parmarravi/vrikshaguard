import "server-only";
import fs from "node:fs";
import path from "node:path";
import { CITIES, getCity } from "@/data/cities";
import { slugify } from "./util";

export interface Ward {
  id: string;
  name: string;
  code: string;
  zone: string;
  zoneSlug: string;
  cityId: string;
  center: [number, number]; // lat, lng
}

type Feature = {
  properties: { id: string; name: string; code: string; zone: string };
  geometry: { type: string; coordinates: unknown };
};

const cache = new Map<string, Ward[]>();

function centroid(geom: Feature["geometry"]): [number, number] {
  let sx = 0, sy = 0, n = 0;
  const walk = (c: unknown) => {
    if (Array.isArray(c) && typeof c[0] === "number") {
      sx += c[0] as number; sy += c[1] as number; n++;
    } else if (Array.isArray(c)) c.forEach(walk);
  };
  walk(geom.coordinates);
  return [+(sy / n).toFixed(5), +(sx / n).toFixed(5)];
}

export function getWards(cityId: string): Ward[] {
  if (cache.has(cityId)) return cache.get(cityId)!;
  const city = getCity(cityId);
  if (!city) return [];
  const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", city.geo), "utf8"));
  const wards: Ward[] = (raw.features as Feature[]).map((f) => ({
    id: f.properties.id,
    name: f.properties.name,
    code: f.properties.code,
    zone: f.properties.zone,
    zoneSlug: slugify(f.properties.zone),
    cityId,
    center: centroid(f.geometry),
  }));
  wards.sort((a, b) => a.zone.localeCompare(b.zone, "en", { numeric: true }) || a.code.localeCompare(b.code, "en", { numeric: true }));
  cache.set(cityId, wards);
  return wards;
}

export function getZones(cityId: string) {
  const map = new Map<string, { slug: string; name: string; wards: Ward[] }>();
  for (const w of getWards(cityId)) {
    if (!map.has(w.zoneSlug)) map.set(w.zoneSlug, { slug: w.zoneSlug, name: w.zone, wards: [] });
    map.get(w.zoneSlug)!.wards.push(w);
  }
  return [...map.values()];
}

export const allWards = () => CITIES.flatMap((c) => getWards(c.id));
