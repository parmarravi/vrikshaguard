"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Notice } from "@/lib/sample";
import NoticeCard from "./NoticeCard";

const STATUSES = ["Objections open", "Hearing scheduled", "Decision pending", "On hold", "Approved"];

export default function NoticeExplorer({ notices, cities }: { notices: Notice[]; cities: { id: string; name: string }[] }) {
  const sp = useSearchParams();
  const [city, setCity] = useState(sp.get("city") ?? "");
  const [status, setStatus] = useState(sp.get("status") ?? "Objections open");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(20);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return notices.filter(
      (n) =>
        (!city || n.cityId === city) &&
        (!status || n.status === status) &&
        (!t || `${n.wardName} ${n.zone} ${n.project} ${n.id} ${n.species.map((s) => s.name).join(" ")}`.toLowerCase().includes(t))
    );
  }, [notices, city, status, q]);

  const trees = list.reduce((s, n) => s + n.fell + n.transplant, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-3 ring-1 ring-stone-200">
        <select value={city} onChange={(e) => { setCity(e.target.value); setLimit(20); }} className="rounded-lg border border-stone-300 px-3 py-2 text-sm">
          <option value="">All cities</option>
          {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setLimit(20); }} className="rounded-lg border border-stone-300 px-3 py-2 text-sm">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ward, project, species or notice ID" className="min-w-[220px] flex-1 rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      </div>
      <p className="text-sm text-stone-600"><strong>{list.length}</strong> notices · <strong>{trees.toLocaleString("en-IN")}</strong> trees</p>
      <div className="grid gap-4 lg:grid-cols-2">
        {list.slice(0, limit).map((n) => <NoticeCard key={n.id} n={n} />)}
      </div>
      {list.length > limit && (
        <button onClick={() => setLimit(limit + 20)} className="mx-auto block rounded-xl bg-white px-5 py-2 text-sm font-semibold ring-1 ring-stone-300 hover:ring-stone-500">
          Show more
        </button>
      )}
    </div>
  );
}
