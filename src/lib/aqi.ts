// Indian National Air Quality Index (CPCB, 2014) from PM2.5 and PM10 24-hour averages.
// Breakpoints: CPCB "National Air Quality Index" (2014). Official NAQI needs at least three pollutants
// including one PM, measured at a CAAQMS station; here we estimate it from modelled PM only.

export type AqiCategory = "Good" | "Satisfactory" | "Moderate" | "Poor" | "Very poor" | "Severe";

const PM25: [number, number, number, number][] = [
  [0, 30, 0, 50], [30, 60, 50, 100], [60, 90, 100, 200], [90, 120, 200, 300], [120, 250, 300, 400], [250, 380, 400, 500],
];
const PM10: [number, number, number, number][] = [
  [0, 50, 0, 50], [50, 100, 50, 100], [100, 250, 100, 200], [250, 350, 200, 300], [350, 430, 300, 400], [430, 510, 400, 500],
];

function sub(c: number, table: typeof PM25) {
  if (!(c >= 0)) return NaN;
  for (const [cl, ch, il, ih] of table) if (c <= ch) return Math.round(il + ((ih - il) * (c - cl)) / (ch - cl));
  return 500;
}

export const META: Record<AqiCategory, { color: string; text: string; advice: string }> = {
  Good: { color: "#2e9e4f", text: "#ffffff", advice: "Minimal impact. A good day to be outdoors." },
  Satisfactory: { color: "#8cc63f", text: "#14310f", advice: "Minor breathing discomfort for sensitive people." },
  Moderate: { color: "#f2c418", text: "#3a2f00", advice: "Discomfort for people with lung or heart disease, children and older adults." },
  Poor: { color: "#f28c28", text: "#3a1d00", advice: "Breathing discomfort for most people on prolonged exposure. Limit long outdoor exercise." },
  "Very poor": { color: "#e03a3a", text: "#ffffff", advice: "Respiratory illness on prolonged exposure. Keep windows shut at peak hours; use a HEPA purifier." },
  Severe: { color: "#8b1a1a", text: "#ffffff", advice: "Affects healthy people too. Stay indoors, avoid exertion, and protect children and the elderly." },
};

export function category(aqi: number): AqiCategory {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very poor";
  return "Severe";
}

export function indianAqi(pm25avg: number, pm10avg: number) {
  const a = sub(pm25avg, PM25), b = sub(pm10avg, PM10);
  const vals = [a, b].filter((x) => !Number.isNaN(x));
  if (!vals.length) return null;
  const aqi = Math.max(...vals);
  return { aqi, category: category(aqi), driver: a >= b || Number.isNaN(b) ? "PM2.5" : "PM10" };
}

export interface AirReading {
  aqi: number;
  category: AqiCategory;
  driver: string;
  pm25: number; // current hour
  pm10: number;
  pm25avg: number; // last 24 h
  pm10avg: number;
  usAqi?: number;
  time: string; // local ISO of current hour
}

const cache = new Map<string, Promise<AirReading>>();

/** Live modelled air quality from Open-Meteo (CAMS). Runs in the visitor's browser; no API key needed. */
export function fetchAir(lat: number, lon: number): Promise<AirReading> {
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  if (!cache.has(key)) {
    const url =
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
      `&current=pm2_5,pm10,us_aqi&hourly=pm2_5,pm10&past_days=1&forecast_days=1&timezone=Asia%2FKolkata`;
    const p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d) => {
        const now: string = d.current?.time ?? "";
        const times: string[] = d.hourly?.time ?? [];
        const next = times.findIndex((t) => t > now);
        const idx = next === -1 ? times.length - 1 : Math.max(0, next - 1);
        const last24 = (arr: (number | null)[]) => {
          const xs = arr.slice(Math.max(0, idx - 23), idx + 1).filter((x): x is number => typeof x === "number");
          return xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : NaN;
        };
        const pm25avg = last24(d.hourly?.pm2_5 ?? []);
        const pm10avg = last24(d.hourly?.pm10 ?? []);
        const r = indianAqi(pm25avg, pm10avg);
        if (!r) throw new Error("no data");
        return {
          ...r, pm25avg, pm10avg,
          pm25: d.current?.pm2_5 ?? NaN, pm10: d.current?.pm10 ?? NaN, usAqi: d.current?.us_aqi, time: now,
        } satisfies AirReading;
      });
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return cache.get(key)!;
}
