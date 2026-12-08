"use client";
import { useMemo, useState } from "react";
import { Briefcase } from "lucide-react";
import type { VacancyItem } from "@/data/governance";
import { ExtLink, SampleBadge } from "./ui";
import { cx } from "@/lib/util";

const CATEGORIES = ["All", "Field Forest Cadre", "Urban Arborist & GIS", "Tree Authority Expert Seat"] as const;

export default function CareersExplorer({ items }: { items: VacancyItem[] }) {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter(
      (v) =>
        (cat === "All" || v.category === cat) &&
        (!t || `${v.title} ${v.department} ${v.location} ${v.qualification} ${v.responsibilities}`.toLowerCase().includes(t))
    );
  }, [items, cat, q]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-3 ring-1 ring-stone-200">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cx(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                cat === c ? "bg-emerald-800 text-white" : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter by role, department, state or qualification"
          className="min-w-[220px] flex-1 rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((v) => (
          <article key={v.id} className="flex flex-col justify-between rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
                  <Briefcase size={12} /> {v.category}
                </span>
                <SampleBadge label={v.status} />
              </div>
              <h3 className="mt-2 text-lg font-bold text-stone-900">{v.title}</h3>
              <p className="text-sm font-medium text-stone-600">{v.department} · {v.location}</p>
              <p className="mt-2 text-sm text-stone-600">{v.responsibilities}</p>
              <p className="mt-2 text-xs text-stone-500"><strong className="text-stone-700">Eligibility:</strong> {v.qualification}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs">
              <span className="text-stone-500">{v.posts}</span>
              <ExtLink href={v.url} className="font-semibold">{v.applyVia}</ExtLink>
            </div>
          </article>
        ))}
      </div>
      {!list.length && <p className="rounded-xl bg-white p-4 text-sm text-stone-600 ring-1 ring-stone-200">No roles match that filter.</p>}
    </div>
  );
}
