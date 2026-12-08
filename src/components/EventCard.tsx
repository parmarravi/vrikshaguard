import { Clock, MapPin, Users } from "lucide-react";
import type { CivicEvent } from "@/data/events";
import Scene from "./Scene";

const KIND_TONE: Record<string, string> = {
  "Planting drive": "bg-emerald-100 text-emerald-900",
  Workshop: "bg-sky-100 text-sky-900",
  "Tree walk": "bg-amber-100 text-amber-900",
  "Public hearing": "bg-rose-100 text-rose-900",
  "Tree census": "bg-violet-100 text-violet-900",
};

export default function EventCard({ e }: { e: CivicEvent }) {
  const d = new Date(e.date + "T00:00:00+05:30");
  const day = d.toLocaleDateString("en-IN", { day: "numeric", timeZone: "Asia/Kolkata" });
  const mon = d.toLocaleDateString("en-IN", { month: "short", timeZone: "Asia/Kolkata" });
  const wk = d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" });
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative h-36 overflow-hidden">
        <Scene kind={e.scene} className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 w-14 overflow-hidden rounded-xl bg-white text-center shadow-md">
          <p className="bg-emerald-800 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{mon}</p>
          <p className="text-xl font-extrabold leading-7 text-stone-900">{day}</p>
          <p className="pb-1 text-[10px] font-medium text-stone-500">{wk}</p>
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-950">Sample</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${KIND_TONE[e.kind]}`}>{e.kind}</span>
          <span className="text-xs font-medium text-stone-500">{e.city}</span>
        </div>
        <h3 className="mt-2 font-bold leading-snug text-stone-900">{e.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-stone-600">{e.blurb}</p>
        <div className="mt-auto space-y-1 pt-3 text-xs text-stone-500">
          <p className="flex items-center gap-1.5"><MapPin size={13} /> {e.place}</p>
          <p className="flex items-center gap-1.5"><Clock size={13} /> {e.time}</p>
          <p className="flex items-center gap-1.5"><Users size={13} /> {e.going} going · by {e.organiser}</p>
        </div>
      </div>
    </article>
  );
}
