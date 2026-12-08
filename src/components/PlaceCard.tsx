import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Place } from "@/data/places";
import Scene from "./Scene";

export default function PlaceCard({ p, tall = false }: { p: Place; tall?: boolean }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-emerald-950 text-white ring-1 ring-emerald-900/20">
      <div className={`relative overflow-hidden ${tall ? "h-72" : "h-44"}`}>
        <Scene kind={p.scene} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-emerald-900">{p.type}</span>
        <div className="absolute inset-x-4 bottom-3">
          <p className="text-xs font-semibold text-amber-300">{p.highlight}</p>
          <h3 className="text-xl font-extrabold leading-tight">{p.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 pt-2">
        <p className="flex items-center gap-1.5 text-xs text-emerald-100/70"><MapPin size={13} /> {p.near}, {p.stateName}</p>
        <p className="mt-2 text-sm text-emerald-50/85">{p.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.bestFor.map((b) => <span key={b} className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-emerald-50">{b}</span>)}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-4 text-xs font-semibold">
          <Link href={`/state/${p.state}`} className="text-amber-300 hover:underline">{p.stateName} tree laws & portals →</Link>
          {p.cityId && <Link href={`/city/${p.cityId}`} className="text-emerald-200 hover:underline">City ward map →</Link>}
        </div>
      </div>
    </article>
  );
}
