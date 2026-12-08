import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import GeoMap from "@/components/GeoMap";
import { CanopyHistorySlider } from "@/components/CanopyHistorySlider";
import NoticeCard from "@/components/NoticeCard";
import { Crumbs, ExtLink, RealBadge, SampleBadge, Section, Stat, ZONE_COLORS } from "@/components/ui";
import { CITIES, getCity } from "@/data/cities";
import { CITY_CORPORATIONS } from "@/data/governance";
import { getState } from "@/data/states";
import { getCanopyHistoryYears, getCityCanopyHistory, getCityCanopyMeta, getWardGroupCanopy } from "@/lib/canopy";
import { getWards, getZones } from "@/lib/geo";
import { noticesByCity } from "@/lib/sample";
import { AqiCard } from "@/components/LiveAqi";
import { cityAqiCoords } from "@/data/aqiCities";

export const dynamicParams = false;
export const generateStaticParams = () => CITIES.map((c) => ({ city: c.id }));
export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  return { title: getCity(city)?.name };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: id } = await params;
  const c = getCity(id);
  if (!c) notFound();
  const state = getState(c.state)!;
  const zones = getZones(c.id);
  const wards = getWards(c.id);
  const zoneColor = Object.fromEntries(zones.map((z, i) => [z.slug, ZONE_COLORS[i % ZONE_COLORS.length]]));
  const colors = Object.fromEntries(wards.map((w) => [w.id, zoneColor[w.zoneSlug]]));
  const tooltips = Object.fromEntries(wards.map((w) => [w.id, `${c.wardLabel} ${w.code} · ${w.zone}`]));
  const notices = noticesByCity(c.id);
  const open = notices.filter((n) => n.status === "Objections open");
  const trees = notices.reduce((s, n) => s + n.fell + n.transplant, 0);
  const canopy = getWardGroupCanopy(c.id, wards.map((w) => w.id));
  const canopyMeta = getCityCanopyMeta(c.id);
  const canopyHistory = getCityCanopyHistory(c.id);
  const historyYears = getCanopyHistoryYears();
  const corp = CITY_CORPORATIONS[c.id];

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <Crumbs items={[{ href: "/", label: "India" }, { href: `/state/${state.slug}`, label: state.name }, { label: c.name }]} />
        <h1 className="text-3xl font-extrabold tracking-tight">{c.name}</h1>
        <p className="text-stone-600">{c.body} · Tree authority: {c.treeAuthority}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label={`${c.zoneLabel}s`} value={zones.length} sub="From real boundaries" />
        <Stat label={`${c.wardLabel}s`} value={wards.length} sub={c.boundary.vintage} />
        <Stat
          label="Avg. canopy"
          value={`${canopy.avgCanopyPct}%`}
          sub={`${canopy.avgChange10y > 0 ? "+" : ""}${canopy.avgChange10y} pts veg vs ${canopyMeta?.baselineDate.slice(0, 4) ?? "2017"} · ${canopy.totalTreeHa.toLocaleString("en-IN")} ha`}
          real
        />
        <Stat label="Objection windows open" value={open.length} sample />
        <Stat label="Trees in pending notices" value={trees.toLocaleString("en-IN")} sample />
      </div>

      {canopyHistory && (
        <CanopyHistorySlider
          title={`10-year NASA Landsat canopy trend (${c.name})`}
          label={`${c.name} ward avg`}
          years={historyYears}
          series={canopyHistory.avgCanopyPct}
          yearMeta={canopyHistory.years}
        />
      )}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-stone-700">Click a {c.wardLabel.toLowerCase()} · coloured by {c.zoneLabel.toLowerCase()}</p>
            <RealBadge label="Real boundaries" />
          </div>
          <GeoMap url={c.geo} colors={colors} tooltips={tooltips} hrefBase={`/city/${c.id}/ward/`} height={560} />
          <div className="mt-3 rounded-xl bg-white p-3 text-xs text-stone-600 ring-1 ring-stone-200">
            <p className="flex gap-1.5"><Info size={14} className="mt-0.5 shrink-0 text-stone-400" />
              <span>Boundaries: <ExtLink href={c.boundary.url}>{c.boundary.label}</ExtLink> ({c.boundary.vintage}). {c.boundary.caveat}</span>
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {cityAqiCoords(c.id) && <AqiCard label={c.name} lat={cityAqiCoords(c.id)!.lat} lon={cityAqiCoords(c.id)!.lon} />}
          <p className="text-sm font-semibold text-stone-700">{c.zoneLabel}s</p>
          <div className="max-h-[380px] space-y-2 overflow-auto pr-1">
            {zones.map((z) => {
              const zOpen = open.filter((n) => n.zoneSlug === z.slug).length;
              const zCanopy = getWardGroupCanopy(c.id, z.wards.map((w) => w.id));
              return (
                <Link key={z.slug} href={`/city/${c.id}/zone/${z.slug}`} className="block rounded-xl bg-white p-3 ring-1 ring-stone-200 hover:ring-emerald-300">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-semibold"><span className="h-3 w-3 rounded" style={{ background: zoneColor[z.slug] }} />{z.name}</span>
                    <span className="text-xs text-stone-500">{zCanopy.avgCanopyPct}% canopy · {z.wards.length} {c.wardLabel.toLowerCase()}s · {zOpen} open*</span>
                  </div>
                  {z.wards.length <= 12 && (
                    <p className="mt-1 text-xs text-stone-500">{z.wards.map((w) => w.name).join(" · ")}</p>
                  )}
                </Link>
              );
            })}
          </div>
          <p className="text-xs text-stone-500">* Sample data</p>
        </div>
      </div>

      <Section title="Open notices" kicker={<span className="inline-flex items-center gap-2">Residents can vote and draft objections <SampleBadge /></span>}
        action={<Link href={`/notices?city=${c.id}`} className="text-sm font-semibold text-emerald-800 hover:underline">All {c.name} notices →</Link>}>
        <div className="grid gap-4 lg:grid-cols-2">{open.slice(0, 6).map((n) => <NoticeCard key={n.id} n={n} />)}</div>
      </Section>

      {corp && (
        <Section
          title="Corporations & tree governance"
          kicker={corp.statutoryAct}
          action={<Link href="/careers" className="text-sm font-semibold text-emerald-800 hover:underline">Forest &amp; arborist vacancies →</Link>}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {corp.corporations.map((co) => (
              <div key={co.name} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
                <p className="font-bold text-stone-900">{co.name}</p>
                <p className="mt-1 text-sm text-stone-600">{co.role}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-stone-500">{corp.authorityNote} Open any {c.wardLabel.toLowerCase()} above to see ward-level officer designations and duties.</p>
        </Section>
      )}
    </div>
  );
}
