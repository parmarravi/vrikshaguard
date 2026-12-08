"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { Satellite } from "lucide-react";
import { RealBadge } from "./ui";
import { cx } from "@/lib/util";

export interface YearMeta {
  date: string;
  scenes: string[];
}

export function CanopyHistorySlider({
  title,
  label,
  years,
  series,
  yearMeta,
}: {
  title: string;
  label: string;
  years: number[];
  series: number[];
  yearMeta?: Record<string, YearMeta>;
}) {
  const sliderId = useId();
  const [idx, setIdx] = useState(years.length - 1);

  const year = years[idx];
  const current = series[idx] ?? 0;
  const baseline = series[0] ?? 0;
  const delta = +(current - baseline).toFixed(1);
  const meta = yearMeta?.[String(year)];

  const minV = Math.max(0, Math.floor(Math.min(...series) / 5) * 5 - 2);
  const maxV = Math.min(100, Math.ceil(Math.max(...series) / 5) * 5 + 3);
  const span = Math.max(5, maxV - minV);
  const xOf = (i: number) => 34 + (i / Math.max(1, years.length - 1)) * 340;
  const yOf = (v: number) => 126 - ((v - minV) / span) * 100;
  const linePath = series.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${xOf(series.length - 1).toFixed(1)},126 L${xOf(0).toFixed(1)},126 Z`;

  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-stone-900">
              <Satellite size={16} className="text-emerald-700" /> {title}
            </h3>
            <RealBadge label="NASA Landsat 8/9" />
          </div>
          <p className="mt-0.5 text-xs text-stone-500">
            Dry-winter (Dec/Jan) 30m NASA/USGS Landsat C2 L2 cloud-masked NDVI trend anchored to ESA WorldCover 10m (2021).
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label} · {year}</p>
          <p className="text-3xl font-extrabold tabular-nums text-emerald-900">{current.toFixed(1)}%</p>
          <p className={cx("text-xs font-semibold", delta >= 0 ? "text-emerald-700" : "text-rose-700")}>
            {idx === 0 ? `Baseline year (${years[0]})` : `${delta > 0 ? "+" : ""}${delta.toFixed(1)} pts vs ${years[0]}`}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-semibold text-stone-600">
          <label htmlFor={sliderId}>Select year</label>
          <span className="font-mono text-stone-900">{year}</span>
        </div>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={years.length - 1}
          step={1}
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          className="mt-1.5 w-full accent-emerald-700"
        />
        <div className="mt-1.5 flex flex-wrap justify-between gap-1">
          {years.map((y, i) => (
            <button
              key={y}
              type="button"
              onClick={() => setIdx(i)}
              className={cx(
                "rounded-md px-2 py-0.5 text-[11px] font-semibold transition",
                i === idx ? "bg-emerald-800 text-white" : "text-stone-500 hover:bg-stone-100 hover:text-stone-900"
              )}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-stone-50 p-3 ring-1 ring-stone-200">
        <svg viewBox="0 0 390 146" className="w-full" role="img" aria-label={`10-year canopy trend chart for ${label}`}>
          <line x1="34" y1="126" x2="374" y2="126" stroke="#d6d3d1" strokeWidth="1" />
          <line x1="34" y1="26" x2="34" y2="126" stroke="#d6d3d1" strokeWidth="1" />
          <text x="29" y="129" textAnchor="end" fontSize="9" fill="#78716c">{minV}%</text>
          <text x="29" y="30" textAnchor="end" fontSize="9" fill="#78716c">{maxV}%</text>
          <path d={areaPath} fill="#10b981" fillOpacity="0.14" />
          <path d={linePath} fill="none" stroke="#047857" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1={xOf(idx)} y1="26" x2={xOf(idx)} y2="126" stroke="#065f46" strokeWidth="1" strokeDasharray="3 2" />
          {series.map((v, i) => (
            <circle
              key={years[i]}
              cx={xOf(i)}
              cy={yOf(v)}
              r={i === idx ? 5 : 3}
              fill={i === idx ? "#065f46" : "#10b981"}
              stroke="#ffffff"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => setIdx(i)}
            />
          ))}
          {years.map((y, i) => (
            <text key={y} x={xOf(i)} y="140" textAnchor="middle" fontSize="8.5" fill={i === idx ? "#065f46" : "#78716c"} fontWeight={i === idx ? "700" : "400"}>
              {String(y).slice(2)}&apos;
            </text>
          ))}
        </svg>
      </div>

      {meta && (
        <p className="mt-2 text-[11px] text-stone-500">
          Acquisition: <strong>{meta.date}</strong> · NASA Landsat scenes: <span className="font-mono">{meta.scenes.join(", ")}</span>
        </p>
      )}
    </div>
  );
}

export function MultiCityCanopySlider({
  years,
  cities,
}: {
  years: number[];
  cities: { id: string; name: string; series: number[] }[];
}) {
  const sliderId = useId();
  const [idx, setIdx] = useState(years.length - 1);
  const year = years[idx];

  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-stone-200">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold text-stone-900">
              <Satellite size={18} className="text-emerald-700" /> 10-year city canopy trend ({years[0]}–{years[years.length - 1]})
            </h3>
            <RealBadge label="NASA Landsat 8/9" />
          </div>
          <p className="mt-1 text-sm text-stone-600">
            Slide across 10 dry-winter seasons of NASA/USGS Landsat 8 &amp; 9 Collection 2 Level-2 imagery (anchored to ESA WorldCover 10m).
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 px-4 py-2 text-right ring-1 ring-emerald-200">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Selected year</p>
          <p className="font-mono text-2xl font-extrabold text-emerald-950">{year}</p>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={sliderId} className="sr-only">Select canopy year</label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={years.length - 1}
          step={1}
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          className="w-full accent-emerald-700"
        />
        <div className="mt-1.5 flex flex-wrap justify-between gap-1">
          {years.map((y, i) => (
            <button
              key={y}
              type="button"
              onClick={() => setIdx(i)}
              className={cx(
                "rounded-md px-2.5 py-0.5 text-xs font-semibold transition",
                i === idx ? "bg-emerald-800 text-white" : "text-stone-500 hover:bg-stone-100 hover:text-stone-900"
              )}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cities.map((c) => {
          const val = c.series[idx] ?? 0;
          const base = c.series[0] ?? 0;
          const diff = +(val - base).toFixed(1);
          return (
            <Link key={c.id} href={`/city/${c.id}`} className="rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200 transition hover:ring-emerald-400">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-bold text-stone-900">{c.name}</p>
                <span className={cx("text-xs font-semibold", diff >= 0 ? "text-emerald-700" : "text-rose-700")}>
                  {idx === 0 ? "baseline" : `${diff > 0 ? "+" : ""}${diff.toFixed(1)} pts`}
                </span>
              </div>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-900">{val.toFixed(1)}%</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-stone-200">
                <div className="h-full rounded-full bg-emerald-700 transition-all" style={{ width: `${Math.min(100, val)}%` }} />
              </div>
              <p className="mt-1.5 text-[11px] text-stone-500">{years[0]}: {base.toFixed(1)}% → {year}: {val.toFixed(1)}%</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
