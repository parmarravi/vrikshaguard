import Link from "next/link";
import { ArrowRight, FileSearch, Landmark, MessageSquareHeart, Sprout } from "lucide-react";
import GeoMap from "@/components/GeoMap";
import { MultiCityCanopySlider } from "@/components/CanopyHistorySlider";
import SearchBox from "@/components/SearchBox";
import NoticeCard from "@/components/NoticeCard";
import { Crumbs, RealBadge, SampleBadge, Section, Stat } from "@/components/ui";
import { STATES, STATUS_META, stateStatus } from "@/data/states";
import { CITIES } from "@/data/cities";
import { getCanopyHistoryYears, getCityCanopyHistory, getWardGroupCanopy } from "@/lib/canopy";
import { getWards, getZones } from "@/lib/geo";
import { allNotices } from "@/lib/sample";
import { searchIndex } from "@/lib/search";

export const metadata = { title: "Pan-India transparency dashboard" };

export default function Dashboard() {
  const colors = Object.fromEntries(STATES.map((s) => [s.slug, STATUS_META[stateStatus(s)].color]));
  const tooltips = Object.fromEntries(STATES.map((s) => [s.slug, STATUS_META[stateStatus(s)].label]));
  const wardCount = CITIES.reduce((n, c) => n + getWards(c.id).length, 0);
  const lawCount = STATES.filter((s) => s.verification !== "not-researched").length;
  const notices = allNotices();
  const open = notices.filter((n) => n.status === "Objections open");
  const latestOpen = [...open].sort((a, b) => a.objectionDeadline.localeCompare(b.objectionDeadline)).slice(0, 4);

  return (
    <div className="space-y-12">
      <section className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-5 pt-2">
          <Crumbs items={[{ href: "/", label: "Home" }, { label: "Dashboard" }]} />
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-stone-900 md:text-5xl">
            Pan-India transparency dashboard
          </h1>
          <p className="text-lg text-stone-600">
            Pick a state, then a city, a zone and a ward. See what is proposed for felling, what the law says, and what your neighbours think, then add your own voice.
          </p>
          <SearchBox items={searchIndex()} placeholder="Try “Kandivali”, “R/S”, “Aundh”, “Koramangala”…" />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="States & UTs" value={STATES.length} sub={`${lawCount} with law & portals listed`} />
            <Stat label="Wards mapped" value={wardCount} sub={`${CITIES.length} cities, real boundaries`} />
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-stone-700">Click a state</p>
            <RealBadge label="Real boundaries" />
          </div>
          <GeoMap url="/geo/india-states.json" keyProp="slug" colors={colors} tooltips={tooltips} hrefBase="/state/" tiles={false} height={560} />
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-stone-600">
            {Object.values(STATUS_META).map((m) => (
              <span key={m.label} className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded" style={{ background: m.color }} /> {m.label}</span>
            ))}
          </div>
        </div>
      </section>

      <Section title="Cities with ward maps" kicker="Real ward and zone boundaries. Notice feeds connect city by city.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CITIES.map((c) => {
            const n = notices.filter((x) => x.cityId === c.id);
            const wards = getWards(c.id);
            const canopy = getWardGroupCanopy(c.id, wards.map((w) => w.id));
            return (
              <Link key={c.id} href={`/city/${c.id}`} className="group rounded-2xl bg-white p-5 ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-emerald-300">
                <p className="text-xs font-medium text-stone-500">{STATES.find((s) => s.slug === c.state)?.name}</p>
                <p className="mt-1 text-xl font-bold text-stone-900">{c.name}</p>
                <p className="text-xs text-stone-500">{c.body}</p>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
                  <div><p className="text-lg font-bold">{getZones(c.id).length}</p><p className="text-stone-500">{c.zoneLabel.toLowerCase()}s</p></div>
                  <div><p className="text-lg font-bold">{wards.length}</p><p className="text-stone-500">{c.wardLabel.toLowerCase()}s</p></div>
                  <div><p className="text-lg font-bold text-emerald-800">{canopy.avgCanopyPct}%</p><p className="text-stone-500">canopy</p></div>
                  <div><p className="text-lg font-bold text-amber-700">{n.filter((x) => x.status === "Objections open").length}</p><p className="text-stone-500">open*</p></div>
                </div>
                <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-800">Open city <ArrowRight size={15} className="transition group-hover:translate-x-0.5" /></p>
              </Link>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-stone-500">* Open notices are sample data.</p>
      </Section>

      <MultiCityCanopySlider
        years={getCanopyHistoryYears()}
        cities={CITIES.map((c) => ({
          id: c.id,
          name: c.name,
          series: getCityCanopyHistory(c.id)?.avgCanopyPct ?? [],
        }))}
      />

      <Section title="Objection windows closing soon" kicker={<span className="inline-flex items-center gap-2">Across all mapped cities <SampleBadge /></span>}
        action={<Link href="/notices" className="text-sm font-semibold text-emerald-800 hover:underline">All notices →</Link>}>
        <div className="grid gap-4 lg:grid-cols-2">
          {latestOpen.map((n) => <NoticeCard key={n.id} n={n} withOpinion={false} />)}
        </div>
      </Section>

      <Section title="How it works">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { icon: FileSearch, t: "Notices, unburied", d: "Municipal tree notices are collected from official portals, read with OCR and turned into ward-level cards with dates, species and counts." },
            { icon: MessageSquareHeart, t: "Public opinion", d: "Residents vote and comment on each proposal and on removal requests. The authority sees the ward's view before the hearing." },
            { icon: Landmark, t: "Objections that count", d: "Draft a proper objection on legal grounds in one minute and send it to the Tree Authority within the statutory window." },
            { icon: Sprout, t: "Accountability after", d: "Every transplanted tree keeps an ID and an inspection timeline, so survival is public, not promised." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <Icon className="text-emerald-700" size={22} />
              <p className="mt-3 font-semibold">{t}</p>
              <p className="mt-1 text-sm text-stone-600">{d}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
