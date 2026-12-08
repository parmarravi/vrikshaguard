"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export interface SearchItem { label: string; sub: string; href: string }

export default function SearchBox({ items, placeholder = "Search a state, city or ward…" }: { items: SearchItem[]; placeholder?: string }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return items.filter((i) => (i.label + " " + i.sub).toLowerCase().includes(t)).slice(0, 8);
  }, [q, items]);
  return (
    <div className="relative">
      <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-stone-300 bg-white py-3 pl-10 pr-3 text-sm shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
      />
      {results.length > 0 && (
        <ul className="absolute z-[600] mt-1 w-full overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-stone-200">
          {results.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="flex items-baseline justify-between gap-3 px-4 py-2 text-sm hover:bg-emerald-50">
                <span className="font-medium text-stone-800">{r.label}</span>
                <span className="truncate text-xs text-stone-500">{r.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
