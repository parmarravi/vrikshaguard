import Link from "next/link";
import { notFound } from "next/navigation";
import GeoMap from "@/components/GeoMap";
import NoticeCard from "@/components/NoticeCard";
import { Crumbs, RealBadge, SampleBadge, Section, Stat } from "@/components/ui";
import { CITIES, getCity } from "@/data/cities";
import { getState } from "@/data/states";
import { getWardGroupCanopy } from "@/lib/canopy";
import { getZones } from "@/lib/geo";
import { noticesByCity, wardMetrics } from "@/lib/sample";

export const dynamicParams = false;
export const generateStaticParams = () => CITIES.flatMap((c) => getZones(c.id).map((z) => ({ city: c.id, zone: z.slug })));
export async function generateMetadata({ params }: { params: Promise<{ city: string; zone: string }> }) {
  const { city, zone } = await params;
  const z = getZones(city).find((x) => x.slug === zone);
  return { title: `${z?.name} · ${getCity(city)?.name}` };
}

export default async function ZonePage({ params }: { params: Promise<{ city: string; zone: string }> }) {
  const { city: cid, zone: zid } = await params;
  const c = getCity(cid);
  const z = c && getZones(c.id).find((x) => x.slug === zid);
  if (!c || !z) notFound();
  const state = getState(c.state)!;
  const notices = noticesByCity(c.id).filter((n) => n.zoneSlug === z.slug);
  const open = notices.filter((n) => n.status === "Objections open");
  const metrics = z.wards.map((w) => ({ w, m: wardMetrics(w) }));
  const zCanopy = getWardGroupCanopy(c.id, z.wards.map((w) => w.id));
  const shade = (p: number) => (p > 25 ? "#166534" : p > 18 ? "#16a34a" : p > 12 ? "#86efac" : "#fde68a");
  const colors = Object.fromEntries(metrics.map(({ w, m }) => [w.id, shade(m.canopyPct)]));
  const tooltips = Object.fromEntries(metrics.map(({ w, m }) => [w.id, `Canopy ${m.canopyPct}% (ESA WorldCover 10m)`]));

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <Crumbs items={[{ href: "/", label: "India" }, { href: `/state/${state.slug}`, label: state.name }, { href: `/city/${c.id}`, label: c.name }, { label: z.name }]} />
        <h1 className="text-3xl font-extrabold tracking-tight">{z.name} <span className="text-lg font-medium text-stone-500">· {c.zoneLabel}, {c.name}</span></h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label={`${c.wardLabel}s`} value={z.wards.length} />
        <Stat label="Open notices" value={open.length} sample />
        <Stat label="Trees in notices" value={notices.reduce((s, n) => s + n.fell + n.transplant, 0)} sample />
        <Stat label="Avg. canopy" value={`${zCanopy.avgCanopyPct}%`} sub={`ESA WorldCover 10m · ${zCanopy.totalTreeHa.toLocaleString("en-IN")} ha`} real />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-stone-700">Shaded by canopy cover (ESA WorldCover 10m) · click a {c.wardLabel.toLowerCase()}</p>
            <RealBadge label="Real boundaries & canopy" />
          </div>
          <GeoMap url={c.geo} colors={colors} tooltips={tooltips} focus={z.wards.map((w) => w.id)} hrefBase={`/city/${c.id}/ward/`} height={500} />
        </div>
        <div className="max-h-[540px] space-y-2 overflow-auto pr-1">
          {metrics.map(({ w, m }) => (
            <Link key={w.id} href={`/city/${c.id}/ward/${w.id}`} className="flex items-center justify-between gap-3 rounded-xl bg-white p-3 ring-1 ring-stone-200 hover:ring-emerald-300">
              <div>
                <p className="font-semibold">{w.name}</p>
                <p className="text-xs text-stone-500">{c.wardLabel} {w.code}</p>
              </div>
              <div className="text-right text-xs text-stone-600">
                <p><strong className="text-stone-900">{m.pending}</strong> trees in notices</p>
                <p>Canopy {m.canopyPct}%</p>
              </div>
            </Link>
          ))}
          <SampleBadge label="Notice counts are sample" />
        </div>
      </div>
      {notices.length > 0 && (
        <Section title={`Notices in ${z.name}`} kicker={<SampleBadge />}>
          <div className="grid gap-4 lg:grid-cols-2">{notices.slice(0, 8).map((n) => <NoticeCard key={n.id} n={n} />)}</div>
        </Section>
      )}
    </div>
  );
}
