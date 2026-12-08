"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, Wind } from "lucide-react";
import { fetchAir, META, type AirReading } from "@/lib/aqi";
import { cx } from "@/lib/util";

type State = { status: "loading" } | { status: "error" } | { status: "ok"; r: AirReading };

function useAir(lat: number, lon: number) {
  const [s, setS] = useState<State>({ status: "loading" });
  const [n, setN] = useState(0);
  useEffect(() => {
    let live = true;
    setS({ status: "loading" });
    fetchAir(lat, lon).then((r) => live && setS({ status: "ok", r })).catch(() => live && setS({ status: "error" }));
    return () => { live = false; };
  }, [lat, lon, n]);
  return [s, () => setN((x) => x + 1)] as const;
}

const hour = (t: string) => (t ? new Date(t + ":00+05:30").toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }) : "");
const fmt = (x: number) => (Number.isFinite(x) ? Math.round(x) : "–");

export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-sky-800 ring-1 ring-sky-300">
      <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-sky-600" /></span>
      Live
    </span>
  );
}

/** Small tile: city name + AQI number + category. */
export function AqiTile({ name, lat, lon, href }: { name: string; lat: number; lon: number; href?: string }) {
  const [s] = useAir(lat, lon);
  const m = s.status === "ok" ? META[s.r.category] : null;
  const body = (
    <div className="flex h-full items-center justify-between gap-3 rounded-2xl bg-white p-3 ring-1 ring-stone-200 transition hover:ring-stone-400">
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-stone-900">{name}</p>
        <p className="text-xs text-stone-500">
          {s.status === "ok" ? `${s.r.category} · PM2.5 ${fmt(s.r.pm25)}` : s.status === "loading" ? "Loading…" : "Unavailable"}
        </p>
      </div>
      <span
        className={cx("grid h-12 w-14 shrink-0 place-items-center rounded-xl text-lg font-extrabold tabular-nums", s.status === "loading" && "animate-pulse bg-stone-100")}
        style={m ? { background: m.color, color: m.text } : { background: "#f5f5f4", color: "#a8a29e" }}
      >
        {s.status === "ok" ? s.r.aqi : "–"}
      </span>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

/** Full card for a city or ward. */
export function AqiCard({ label, lat, lon, note }: { label: string; lat: number; lon: number; note?: string }) {
  const [s, retry] = useAir(lat, lon);
  if (s.status !== "ok")
    return (
      <div className="flex min-h-[176px] flex-col justify-between rounded-2xl bg-white p-4 ring-1 ring-stone-200">
        <div className="flex items-center justify-between"><p className="text-xs font-medium uppercase tracking-wide text-stone-500">Air quality now</p><LiveBadge /></div>
        {s.status === "loading" ? <div className="h-16 animate-pulse rounded-xl bg-stone-100" /> : (
          <div className="text-sm text-stone-600">
            Live air data couldn&apos;t load right now.
            <button onClick={retry} className="ml-2 inline-flex items-center gap-1 font-semibold text-emerald-800"><RefreshCw size={13} /> Retry</button>
          </div>
        )}
        <p className="text-[11px] text-stone-400">{label}</p>
      </div>
    );
  const { r } = s;
  const m = META[r.category];
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200">
      <div className="flex items-center justify-between gap-3 p-4" style={{ background: m.color, color: m.text }}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Air quality now · {label}</p>
          <p className="mt-1 text-4xl font-extrabold tabular-nums leading-none">{r.aqi}</p>
          <p className="text-sm font-bold">{r.category}</p>
        </div>
        <Wind size={40} className="opacity-40" />
      </div>
      <div className="space-y-2 p-4 text-sm">
        <p className="text-stone-700">{m.advice}</p>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-lg bg-stone-50 p-2"><p className="font-bold text-stone-900">{fmt(r.pm25)}</p><p className="text-stone-500">PM2.5 µg/m³</p></div>
          <div className="rounded-lg bg-stone-50 p-2"><p className="font-bold text-stone-900">{fmt(r.pm10)}</p><p className="text-stone-500">PM10 µg/m³</p></div>
          <div className="rounded-lg bg-stone-50 p-2"><p className="font-bold text-stone-900">{r.driver}</p><p className="text-stone-500">Main pollutant</p></div>
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <LiveBadge />
          <p className="text-right text-[11px] text-stone-400">Updated {hour(r.time)} · Indian AQI est. from 24-h PM · CAMS via Open-Meteo</p>
        </div>
        {note && <p className="text-[11px] text-stone-400">{note}</p>}
      </div>
    </div>
  );
}
