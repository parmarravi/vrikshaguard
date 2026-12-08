import Link from "next/link";
import { AlertTriangle, PawPrint, Sun } from "lucide-react";
import Scene from "@/components/Scene";
import { Crumbs } from "@/components/ui";
import { CITY_BENEFITS, INDOOR, TREES, type Benefit } from "@/data/plants";
import { cx } from "@/lib/util";

export const metadata = { title: "Benefits of plants" };

const TONE: Record<Benefit, string> = {
  "Shade & cooling": "bg-sky-100 text-sky-900",
  "Birds & pollinators": "bg-amber-100 text-amber-900",
  Fruit: "bg-rose-100 text-rose-900",
  "Drought-hardy": "bg-orange-100 text-orange-900",
  "Soil & water": "bg-teal-100 text-teal-900",
  Fragrance: "bg-violet-100 text-violet-900",
  "Traditional use": "bg-lime-100 text-lime-900",
  "Street-friendly": "bg-stone-200 text-stone-800",
  "Fast-growing": "bg-emerald-100 text-emerald-900",
};

export default function PlantsPage() {
  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-[28px] bg-emerald-950 text-white">
        <Scene kind="forest" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/65 to-transparent" />
        <div className="relative max-w-2xl space-y-4 p-6 py-12 sm:p-12">
          <div className="[&_a]:!text-emerald-100 [&_span]:!text-white"><Crumbs items={[{ href: "/", label: "Home" }, { label: "Benefits of plants" }]} /></div>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">What trees and plants do for us</h1>
          <p className="text-lg text-emerald-50/90">Ten native trees worth planting in Indian cities, eight easy indoor plants, and an honest account of what each one does.</p>
          <div className="flex flex-wrap gap-2">
            <a href="#trees" className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-white/25">Trees</a>
            <a href="#indoor" className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-white/25">Indoor plants</a>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold tracking-tight">Why city trees matter</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CITY_BENEFITS.map((b) => (
            <div key={b.t} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <p className="font-bold text-emerald-900">{b.t}</p>
              <p className="mt-1 text-sm text-stone-600">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="trees" className="scroll-mt-24">
        <h2 className="text-2xl font-extrabold tracking-tight">Native trees and their benefits</h2>
        <p className="mt-1 max-w-3xl text-stone-600">All are native or long naturalised in India. Check with your garden department or a local botanist which suit your region and soil.</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {TREES.map((t) => (
            <article key={t.name} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="text-xl font-extrabold text-stone-900">{t.name}</h3>
                <span className="text-stone-500">{t.hindi}</span>
                <span className="text-sm italic text-stone-400">{t.botanical}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.benefits.map((b) => <span key={b} className={cx("rounded-full px-2 py-0.5 text-[11px] font-semibold", TONE[b])}>{b}</span>)}
              </div>
              <p className="mt-3 text-sm text-stone-700">{t.why}</p>
              <p className="mt-2 text-xs text-stone-500"><strong className="text-stone-700">Plant it in:</strong> {t.plantWhere}</p>
              {t.caution && <p className="mt-2 flex gap-1.5 text-xs text-orange-800"><AlertTriangle size={13} className="mt-0.5 shrink-0" /> {t.caution}</p>}
            </article>
          ))}
        </div>
      </section>

      <section id="indoor" className="scroll-mt-24 rounded-3xl bg-[#eef4ea] p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight">Easy indoor plants</h2>
        <p className="mt-1 max-w-3xl text-stone-600">Indoor plants lift mood and make rooms feel calmer, but they don&apos;t measurably clean the air. For that, see the <Link href="/air#indoor" className="font-semibold text-emerald-800 underline">indoor air guide</Link>.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDOOR.map((p) => (
            <article key={p.name} className="flex flex-col rounded-2xl bg-white p-4 ring-1 ring-emerald-900/10">
              <h3 className="font-extrabold text-stone-900">{p.name}</h3>
              <p className="text-xs italic text-stone-400">{p.botanical}</p>
              <p className="mt-2 text-sm text-stone-700">{p.goodFor}</p>
              <p className="mt-1 text-xs text-stone-500">{p.care}</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-3 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-900"><Sun size={11} /> {p.light} light</span>
                <span className={cx("inline-flex items-center gap-1 rounded-full px-2 py-0.5", p.pets === "Safe" ? "bg-emerald-100 text-emerald-900" : p.pets === "Toxic" ? "bg-red-100 text-red-800" : "bg-stone-100 text-stone-600")}>
                  <PawPrint size={11} /> {p.pets === "Safe" ? "Pet-safe" : p.pets === "Toxic" ? "Toxic to cats & dogs" : "Pet safety not listed"}
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-stone-500">Pet safety follows the ASPCA&apos;s toxic and non-toxic plant lists. If a pet chews a toxic plant, call a vet.</p>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:flex-row sm:items-center">
        <p className="font-bold text-stone-900">Ready to plant? Learn the right way, then join a drive near you.</p>
        <div className="flex gap-3">
          <Link href="/learn" className="rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white">Learn to plant</Link>
          <Link href="/events" className="rounded-xl px-4 py-2 text-sm font-semibold text-emerald-900 ring-1 ring-stone-300">Find a drive</Link>
        </div>
      </section>
    </div>
  );
}
