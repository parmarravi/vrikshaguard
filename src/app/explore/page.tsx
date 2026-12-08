import { Info } from "lucide-react";
import PlaceCard from "@/components/PlaceCard";
import Scene from "@/components/Scene";
import { Crumbs } from "@/components/ui";
import { PLACES, PLACE_TYPES } from "@/data/places";
import { slugify } from "@/lib/util";

export const metadata = { title: "Explore parks, forests & safaris" };

const ANCHOR: Record<string, string> = {
  "National park & safari": "safaris",
  "City park & garden": "city-parks",
  "Mangrove & wetland": "wetlands",
};

const VISIT_RULES = [
  "Book safaris only on the official state forest-department portal, never through touts.",
  "Stay in your vehicle, keep your voice low and never feed or call out to animals.",
  "Carry your plastic back out. Many reserves ban single-use plastic at the gate.",
  "Most core safari zones close during the monsoon. Check dates before you travel.",
  "In city parks, keep to paths. Trampling compacts the soil that old trees' roots need.",
];

export default function ExplorePage() {
  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-[28px] bg-emerald-950 text-white">
        <Scene kind="canopy" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/60 to-transparent" />
        <div className="relative max-w-2xl space-y-4 p-6 py-14 sm:p-12">
          <div className="[&_a]:!text-emerald-100 [&_span]:!text-white"><Crumbs items={[{ href: "/", label: "Home" }, { label: "Explore" }]} /></div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Explore India&apos;s parks, forests and wildlife</h1>
          <p className="text-lg text-emerald-50/90">Tiger reserves, rhino grasslands, lion forests, tidal mangroves, and the green lungs inside our cities.</p>
          <div className="flex flex-wrap gap-2">
            {PLACE_TYPES.map((t) => (
              <a key={t} href={`#${ANCHOR[t]}`} className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-white/25">{t}</a>
            ))}
          </div>
        </div>
      </section>

      {PLACE_TYPES.map((t) => {
        const list = PLACES.filter((p) => p.type === t);
        return (
          <section key={t} id={ANCHOR[t] ?? slugify(t)} className="scroll-mt-24">
            <h2 className="font-display text-2xl font-extrabold tracking-tight">{t === "National park & safari" ? "National parks & safaris" : t === "City park & garden" ? "City parks & gardens" : "Mangroves & wetlands"}</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => <PlaceCard key={p.id} p={p} />)}
            </div>
          </section>
        );
      })}

      <section className="grid gap-6 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Visit responsibly</h2>
          <p className="mt-2 text-stone-600">Tourism can pay for protection, or wear a forest down. A few habits make the difference.</p>
        </div>
        <ul className="space-y-2">
          {VISIT_RULES.map((r) => (
            <li key={r} className="flex gap-2 text-sm text-stone-700"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600" /> {r}</li>
          ))}
        </ul>
      </section>

      <p className="flex gap-2 text-xs text-stone-500">
        <Info size={14} className="mt-0.5 shrink-0" />
        Descriptions cover what each place is known for. Opening times, fees and safari zones change every season and are not listed here. Check the official portal before you travel.
      </p>
    </div>
  );
}
