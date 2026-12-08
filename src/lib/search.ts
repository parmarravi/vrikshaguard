import "server-only";
import { STATES } from "@/data/states";
import { CITIES } from "@/data/cities";
import { getWards, getZones } from "./geo";
import type { SearchItem } from "@/components/SearchBox";

export function searchIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  for (const s of STATES) items.push({ label: s.name, sub: s.kind, href: `/state/${s.slug}` });
  for (const c of CITIES) {
    items.push({ label: c.name, sub: `City · ${c.body}`, href: `/city/${c.id}` });
    for (const z of getZones(c.id)) items.push({ label: z.name, sub: `${c.zoneLabel} · ${c.name}`, href: `/city/${c.id}/zone/${z.slug}` });
    for (const w of getWards(c.id)) items.push({ label: w.name, sub: `${c.wardLabel} ${w.code} · ${w.zone} · ${c.name}`, href: `/city/${c.id}/ward/${w.id}` });
  }
  return items;
}
