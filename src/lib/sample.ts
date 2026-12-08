import "server-only";
// SAMPLE DATA GENERATOR
// Everything produced here is illustrative. It is generated from a fixed seed per ward
// so pages look realistic and stay stable between builds. Replace each function with
// a real data source (see /transparency) as feeds come online.
import { CITIES, getCity } from "@/data/cities";
import { getWardCanopy } from "./canopy";
import { getWards, type Ward } from "./geo";
import { rng, SAMPLE_TODAY } from "./util";

export type NoticeStatus = "Objections open" | "Hearing scheduled" | "Decision pending" | "On hold" | "Approved";
export interface Notice {
  id: string;
  cityId: string;
  cityName: string;
  stateSlug: string;
  wardId: string;
  wardName: string;
  zone: string;
  zoneSlug: string;
  project: string;
  applicant: string;
  fell: number;
  transplant: number;
  species: { name: string; count: number }[];
  published: string;
  objectionDeadline: string;
  hearing?: string;
  status: NoticeStatus;
  sourceLabel: string;
  sourceUrl: string;
  opinion: { support: number; oppose: number; review: number };
  issues: string[];
}

export interface HealthRequest {
  id: string;
  wardId: string;
  species: string;
  girthCm: number;
  reason: string;
  requestedBy: string;
  filed: string;
  verify: { hazard: number; saveable: number };
}

export interface Transplant {
  id: string;
  species: string;
  from: string;
  to: string;
  date: string;
  status: "Healthy" | "Stressed" | "Critical" | "Dead";
  nextInspection: string;
  contractor: string;
}

export interface Drive {
  id: string;
  title: string;
  org: string;
  date: string;
  saplings: number;
  species: string[];
  rsvp: number;
}

export interface Grievance {
  id: string;
  type: string;
  location: string;
  filed: string;
  stage: "Reported" | "Assigned" | "Inspected" | "Resolved";
  slaDays: number;
}

const SPECIES = [
  "Rain tree (Samanea saman)", "Gulmohar (Delonix regia)", "Peepal (Ficus religiosa)", "Banyan (Ficus benghalensis)",
  "Neem (Azadirachta indica)", "Jamun (Syzygium cumini)", "Indian almond (Terminalia catappa)", "Copper pod (Peltophorum pterocarpum)",
  "Bakul (Mimusops elengi)", "Ashoka (Saraca asoca)", "Mango (Mangifera indica)", "Kadamb (Neolamarckia cadamba)",
  "Subabul (Leucaena leucocephala)", "Coconut (Cocos nucifera)", "Arjun (Terminalia arjuna)", "Tamhan (Lagerstroemia speciosa)",
];
const PROJECTS = [
  ["Metro rail: station entry & viaduct pier works", "Metro Rail Corporation"],
  ["Road widening per Development Plan", "Roads Department"],
  ["Housing society redevelopment", "Private developer"],
  ["Stormwater drain upgrade", "Stormwater Drains Department"],
  ["Flyover approach ramp", "Bridges Department"],
  ["Sewage line replacement", "Sewerage Projects"],
  ["Commercial building construction", "Private developer"],
  ["School building expansion", "Education Department"],
] as const;
const ISSUES = [
  "No GPS coordinates for individual trees",
  "Girth / age not recorded",
  "Transplant survival record of contractor not disclosed",
  "Notice not displayed at the site",
  "Includes heritage-size trees (girth > 200 cm)",
  "Alternative alignment not discussed",
  "Objection window shorter than 7 days",
];
const HEALTH_REASONS = [
  "Termite damage at base", "Leaning towards building after monsoon", "Fungal decay in trunk",
  "Branches touching power lines", "Roots lifting compound wall", "Dead upper canopy",
];
const GRIEVANCES = [
  "Concrete / paver blocks around trunk", "Illegal pruning / topping", "Nails & hoardings on trunk",
  "Transplanted tree dying", "Garbage burning near tree", "Night-time cutting report",
];

const iso = (offsetDays: number) => new Date(SAMPLE_TODAY.getTime() + offsetDays * 86400000).toISOString().slice(0, 10);
const pick = <T,>(r: () => number, a: readonly T[]) => a[Math.floor(r() * a.length)];

function noticesFor(w: Ward): Notice[] {
  const city = getCity(w.cityId)!;
  const r = rng("notice:" + w.cityId + w.id);
  const n = r() < 0.35 ? 0 : r() < 0.7 ? 1 : r() < 0.92 ? 2 : 3;
  const out: Notice[] = [];
  for (let i = 0; i < n; i++) {
    const [project, applicant] = pick(r, PROJECTS);
    const total = 3 + Math.floor(r() ** 2 * 140);
    const transplant = Math.floor(total * r() * 0.7);
    const published = -Math.floor(r() * 40);
    const deadline = published + 7 + Math.floor(r() * 8);
    const statusRoll = r();
    let status: NoticeStatus;
    if (deadline >= 0) status = "Objections open";
    else if (statusRoll < 0.35) status = "Hearing scheduled";
    else if (statusRoll < 0.65) status = "Decision pending";
    else if (statusRoll < 0.8) status = "On hold";
    else status = "Approved";
    const spCount = 1 + Math.floor(r() * 4);
    const species: Notice["species"] = [];
    let left = total;
    for (let s = 0; s < spCount && left > 0; s++) {
      const c = s === spCount - 1 ? left : Math.max(1, Math.floor(left * (0.3 + r() * 0.5)));
      const name = pick(r, SPECIES);
      const ex = species.find((x) => x.name === name);
      if (ex) ex.count += c; else species.push({ name, count: c });
      left -= c;
    }
    const issues = ISSUES.filter(() => r() < 0.28);
    const base = 10 + Math.floor(r() * 300);
    out.push({
      id: `${w.cityId.slice(0, 3).toUpperCase()}-${w.code.replace(/[^A-Za-z0-9]/g, "")}-${String(i + 1).padStart(2, "0")}`,
      cityId: w.cityId, cityName: city.name, stateSlug: city.state,
      wardId: w.id, wardName: w.name, zone: w.zone, zoneSlug: w.zoneSlug,
      project, applicant,
      fell: total - transplant, transplant, species,
      published: iso(published), objectionDeadline: iso(deadline),
      hearing: status === "Hearing scheduled" || status === "Objections open" ? iso(deadline + 3 + Math.floor(r() * 10)) : undefined,
      status, sourceLabel: city.noticeSource.label, sourceUrl: city.noticeSource.url,
      opinion: { support: Math.floor(base * r() * 0.5), oppose: Math.floor(base * (0.4 + r())), review: Math.floor(base * r() * 0.6) },
      issues,
    });
  }
  return out;
}

let ALL: Notice[] | null = null;
export function allNotices(): Notice[] {
  if (!ALL) {
    ALL = CITIES.flatMap((c) => getWards(c.id).flatMap(noticesFor)).sort(
      (a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id)
    );
  }
  return ALL;
}
export const noticesByCity = (cityId: string) => allNotices().filter((n) => n.cityId === cityId);
export const noticesByWard = (cityId: string, wardId: string) => allNotices().filter((n) => n.cityId === cityId && n.wardId === wardId);
export const getNotice = (id: string) => allNotices().find((n) => n.id === id);

export function wardMetrics(w: Ward) {
  const r = rng("metrics:" + w.cityId + w.id);
  const sat = getWardCanopy(w.cityId, w.id);
  return {
    canopyPct: sat?.canopyPct ?? +(6 + r() * 28).toFixed(1),
    canopyChange10y: sat?.canopyChange10y ?? +(-(r() * 9) + 1.5).toFixed(1),
    treeHa: sat?.treeHa ?? 0,
    aqi: Math.floor(60 + r() * 190),
    pending: noticesByWard(w.cityId, w.id).reduce((s, n) => s + n.fell + n.transplant, 0),
    transplantSurvival: Math.floor(30 + r() * 60),
    saplings: Math.floor(r() * 900),
    expertSeats: Math.floor(r() * 4),
  };
}

export function wardExtras(w: Ward) {
  const r = rng("extras:" + w.cityId + w.id);
  const health: HealthRequest[] = Array.from({ length: Math.floor(r() * 4) }, (_, i) => ({
    id: `HR-${w.code.replace(/[^A-Za-z0-9]/g, "")}-${i + 1}`,
    wardId: w.id,
    species: pick(r, SPECIES),
    girthCm: 40 + Math.floor(r() * 260),
    reason: pick(r, HEALTH_REASONS),
    requestedBy: pick(r, ["Housing society (sample)", "Resident (sample)", "Ward committee member (sample)"]),
    filed: iso(-Math.floor(r() * 20)),
    verify: { hazard: Math.floor(r() * 30), saveable: Math.floor(r() * 40) },
  }));
  const statuses: Transplant["status"][] = ["Healthy", "Healthy", "Stressed", "Critical", "Dead"];
  const transplants: Transplant[] = Array.from({ length: 3 + Math.floor(r() * 5) }, (_, i) => ({
    id: `TP-${w.code.replace(/[^A-Za-z0-9]/g, "")}-${100 + i}`,
    species: pick(r, SPECIES),
    from: `${w.name}, plot ${10 + Math.floor(r() * 90)}`,
    to: pick(r, ["Municipal garden", "Highway median", "School compound", "Forest-department land", "Public park"]),
    date: iso(-Math.floor(60 + r() * 900)),
    status: pick(r, statuses),
    nextInspection: iso(Math.floor(r() * 120) - 20),
    contractor: `Agency ${String.fromCharCode(65 + Math.floor(r() * 6))} (sample)`,
  }));
  const drives: Drive[] = Array.from({ length: Math.floor(r() * 3) }, (_, i) => ({
    id: `DR-${w.code}-${i}`,
    title: pick(r, ["Native sapling drive", "Miyawaki pocket forest", "Monsoon avenue planting", "School green-cover drive"]),
    org: pick(r, ["Sample Green Collective", "Example Citizens' Tree Trust", "Demo Ward Volunteers"]),
    date: iso(3 + Math.floor(r() * 40)),
    saplings: 20 + Math.floor(r() * 400),
    species: [pick(r, SPECIES), pick(r, SPECIES)],
    rsvp: Math.floor(r() * 120),
  }));
  const grievances: Grievance[] = Array.from({ length: 1 + Math.floor(r() * 4) }, (_, i) => ({
    id: `GR-${w.code.replace(/[^A-Za-z0-9]/g, "")}-${i + 1}`,
    type: pick(r, GRIEVANCES),
    location: `Near ${pick(r, ["main road junction", "municipal school", "bus depot", "market", "railway station", "lake"])}`,
    filed: iso(-Math.floor(r() * 30)),
    stage: pick(r, ["Reported", "Assigned", "Inspected", "Resolved"] as const),
    slaDays: 3 + Math.floor(r() * 12),
  }));
  return { health, transplants, drives, grievances };
}
