"use client";
import { useState } from "react";
import type { CivicEvent, EventKind } from "@/data/events";
import EventCard from "./EventCard";
import { cx } from "@/lib/util";

const KINDS: EventKind[] = ["Planting drive", "Workshop", "Tree walk", "Tree census", "Public hearing"];

export default function EventsExplorer({ events }: { events: CivicEvent[] }) {
  const [city, setCity] = useState("");
  const [kind, setKind] = useState<string>("");
  const cities = [...new Set(events.map((e) => e.city))];
  const list = events.filter((e) => (!city || e.city === city) && (!kind || e.kind === kind));
  const chip = (on: boolean) => cx("rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition", on ? "bg-emerald-900 text-white ring-emerald-900" : "bg-white text-stone-700 ring-stone-300 hover:ring-stone-500");
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button className={chip(!city)} onClick={() => setCity("")}>All cities</button>
        {cities.map((c) => <button key={c} className={chip(city === c)} onClick={() => setCity(c)}>{c}</button>)}
      </div>
      <div className="flex flex-wrap gap-2">
        <button className={chip(!kind)} onClick={() => setKind("")}>All types</button>
        {KINDS.map((k) => <button key={k} className={chip(kind === k)} onClick={() => setKind(k)}>{k}</button>)}
      </div>
      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map((e) => <EventCard key={e.id} e={e} />)}</div>
      ) : (
        <p className="rounded-2xl bg-white p-6 text-sm text-stone-600 ring-1 ring-stone-200">No events match. Try another city or type.</p>
      )}
    </div>
  );
}
