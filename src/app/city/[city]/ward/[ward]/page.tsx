import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, CalendarDays, Sprout, Users } from "lucide-react";
import GeoMap from "@/components/GeoMap";
import { CanopyHistorySlider } from "@/components/CanopyHistorySlider";
import NoticeCard from "@/components/NoticeCard";
import OpinionWidget from "@/components/OpinionWidget";
import ReportCutting from "@/components/ReportCutting";
import { AqiCard } from "@/components/LiveAqi";
import { Crumbs, ExtLink, Pill, RealBadge, SampleBadge, Section, Stat } from "@/components/ui";
import { CITIES, getCity } from "@/data/cities";
import { CITY_CORPORATIONS, getWardRoles } from "@/data/governance";
import { getState } from "@/data/states";
import { getCanopyHistoryYears, getCityCanopyHistory, getCityCanopyMeta, getWardCanopyHistory } from "@/lib/canopy";
import { getWards } from "@/lib/geo";
import { noticesByWard, wardExtras, wardMetrics } from "@/lib/sample";
import { daysFrom, fmtDate } from "@/lib/util";

export const dynamicParams = false;
export const generateStaticParams = () => CITIES.flatMap((c) => getWards(c.id).map((w) => ({ city: c.id, ward: w.id })));
export async function generateMetadata({ params }: { params: Promise<{ city: string; ward: string }> }) {
  const { city, ward } = await params;
  const w = getWards(city).find((x) => x.id === ward);
  return { title: `${w?.name} · ${getCity(city)?.name}` };
}

const TABS = [
  ["notices", "Felling notices"],
  ["requests", "Removal requests"],
  ["transplants", "Transplant ledger"],
  ["plant", "Plant & volunteer"],
  ["complaints", "Complaints"],
  ["officers", "Officers & duties"],
] as const;

export default async function WardPage({ params }: { params: Promise<{ city: string; ward: string }> }) {
  const { city: cid, ward: wid } = await params;
  const c = getCity(cid);
  const w = c && getWards(c.id).find((x) => x.id === wid);
  if (!c || !w) notFound();
  const state = getState(c.state)!;
  const notices = noticesByWard(c.id, w.id);
  const m = wardMetrics(w);
  const canopyMeta = getCityCanopyMeta(c.id);
  const wardHistory = getWardCanopyHistory(c.id, w.id);
  const cityHistory = getCityCanopyHistory(c.id);
  const historyYears = getCanopyHistoryYears();
  const corp = CITY_CORPORATIONS[c.id];
  const roles = getWardRoles(c.id, w.name, w.code, w.zone);
  const x = wardExtras(w);
  const alive = x.transplants.filter((t) => t.status !== "Dead").length;

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <Crumbs items={[
          { href: "/", label: "India" }, { href: `/state/${state.slug}`, label: state.name }, { href: `/city/${c.id}`, label: c.name },
          { href: `/city/${c.id}/zone/${w.zoneSlug}`, label: w.zone }, { label: w.name },
        ]} />
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">{w.name}</h1>
            <p className="text-stone-600">{c.wardLabel} {w.code} · {c.zoneLabel}: {w.zone} · {c.name}</p>
          </div>
          <ReportCutting wardName={w.name} cityName={c.name} helpline={c.helpline} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-stone-700">Ward boundary · neighbours are clickable</p>
            <RealBadge label="Real boundary" />
          </div>
          <GeoMap url={c.geo} colors={{ [w.id]: "#15803d" }} defaultColor="#a8a29e" focus={[w.id]} highlight={w.id} hrefBase={`/city/${c.id}/ward/`} fadeOthers height={400} />
        </div>
        <div className="grid grid-cols-2 content-start gap-3">
          <Stat
            label="Canopy cover"
            value={`${m.canopyPct}%`}
            sub={`${m.canopyChange10y > 0 ? "+" : ""}${m.canopyChange10y} pts veg vs ${canopyMeta?.baselineDate.slice(0, 4) ?? "2017"} · ${m.treeHa} ha`}
            real
          />
          <Stat label="Trees in open notices" value={m.pending} sub={`${notices.length} notice${notices.length === 1 ? "" : "s"}`} sample />
          <Stat label="Transplants alive" value={`${alive}/${x.transplants.length}`} sub="In this ledger" sample />
          <Stat label="Citizen saplings" value={m.saplings} sub="Logged with photos" sample />
          <Stat label="Complaints open" value={x.grievances.filter((g) => g.stage !== "Resolved").length} sample />
          <div className="col-span-2"><AqiCard label={w.name} lat={w.center[0]} lon={w.center[1]} note="City-scale model (~45 km grid): ward-level readings need local sensors." /></div>
          <p className="col-span-2 text-xs text-stone-500">
            Canopy % from ESA WorldCover 10m (2021 tree cover &amp; mangroves); vegetation delta from cloud-masked Sentinel-2 L2A ({canopyMeta?.baselineDate ?? "2017"} vs {canopyMeta?.latestDate ?? "2026"}).
          </p>
        </div>
      </div>

      <nav className="sticky top-[118px] z-[400] -mx-4 flex gap-1 overflow-x-auto border-y border-stone-200 bg-[#f7f7f4]/95 px-4 py-2 backdrop-blur xl:top-[65px]">
        {TABS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium text-stone-600 hover:bg-white hover:text-stone-900">{label}</a>
        ))}
      </nav>

      {wardHistory && (
        <CanopyHistorySlider
          title={`10-year NASA Landsat canopy trend (${w.name})`}
          label={w.name}
          years={historyYears}
          series={wardHistory}
          yearMeta={cityHistory?.years}
        />
      )}

      <Section id="notices" title="Felling & transplant notices" kicker={<span className="inline-flex items-center gap-2">Vote, comment, or draft an objection <SampleBadge /></span>}>
        {notices.length ? (
          <div className="grid gap-4 lg:grid-cols-2">{notices.map((n) => <NoticeCard key={n.id} n={n} showPlace={false} />)}</div>
        ) : (
          <p className="rounded-xl bg-white p-4 text-sm text-stone-600 ring-1 ring-stone-200">No notices for this ward right now.</p>
        )}
      </Section>

      <Section id="requests" title="Tree removal & pruning requests" kicker="Requests from societies and residents, shown publicly before the Tree Officer inspects">
        {x.health.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {x.health.map((h) => (
              <div key={h.id} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
                <div className="flex flex-wrap items-center gap-2"><span className="font-mono text-xs text-stone-500">{h.id}</span><SampleBadge /></div>
                <p className="mt-1 font-semibold">{h.species} · girth {h.girthCm} cm</p>
                <p className="text-sm text-stone-600">Reason given: {h.reason}</p>
                <p className="text-xs text-stone-500">{h.requestedBy} · filed {fmtDate(h.filed)}</p>
                <div className="mt-3">
                  <OpinionWidget topic={`health:${c.id}:${h.id}`} question="Have you seen this tree? Is it really hazardous?" compact
                    options={[
                      { key: "save", label: "Can be saved", color: "bg-emerald-500", base: h.verify.saveable },
                      { key: "hazard", label: "Confirm hazard", color: "bg-red-500", base: h.verify.hazard },
                    ]} />
                </div>
              </div>
            ))}
          </div>
        ) : <p className="rounded-xl bg-white p-4 text-sm text-stone-600 ring-1 ring-stone-200">No removal requests right now.</p>}
      </Section>

      <Section id="transplants" title="Transplant survival ledger" kicker={<span className="inline-flex items-center gap-2">Each transplanted tree keeps an ID and inspection dates <SampleBadge /></span>}>
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-stone-200">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
              <tr><th className="p-3">Tree ID</th><th className="p-3">Species</th><th className="p-3">From → To</th><th className="p-3">Moved</th><th className="p-3">Status</th><th className="p-3">Next inspection</th><th className="p-3">Contractor</th></tr>
            </thead>
            <tbody>
              {x.transplants.map((t) => {
                const d = daysFrom(t.nextInspection);
                return (
                  <tr key={t.id} className="border-t border-stone-100">
                    <td className="p-3 font-mono text-xs">{t.id}</td>
                    <td className="p-3">{t.species}</td>
                    <td className="p-3 text-xs text-stone-600">{t.from} → {t.to}</td>
                    <td className="p-3 text-xs">{fmtDate(t.date)}</td>
                    <td className="p-3"><Pill>{t.status}</Pill></td>
                    <td className={`p-3 text-xs ${d < 0 && t.status !== "Dead" ? "font-semibold text-red-700" : ""}`}>
                      {t.status === "Dead" ? "-" : `${fmtDate(t.nextInspection)}${d < 0 ? ` (overdue ${-d}d)` : ""}`}
                    </td>
                    <td className="p-3 text-xs">{t.contractor}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="plant" title="Plant & volunteer" kicker="Plantation drives published directly by verified NGOs">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {x.drives.map((d) => (
            <div key={d.id} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
              <div className="flex items-center justify-between"><Sprout className="text-emerald-700" size={20} /><SampleBadge /></div>
              <p className="mt-2 font-semibold">{d.title}</p>
              <p className="text-sm text-stone-600">{d.org}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-stone-500"><CalendarDays size={13} /> {fmtDate(d.date)} · {d.saplings} saplings</p>
              <p className="text-xs text-stone-500">{d.species.join(", ")}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-stone-500"><Users size={13} /> {d.rsvp} going</p>
            </div>
          ))}
          <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 p-4 text-sm text-emerald-900">
            <p className="font-semibold">Are you an NGO?</p>
            <p className="mt-1 text-emerald-800">NGOs will register with their NGO Darpan ID to publish drives here directly. Registration opens with the pilot.</p>
            <Link href="/have-your-say" className="mt-2 inline-block font-semibold underline">Register interest</Link>
          </div>
        </div>
      </Section>

      <Section id="complaints" title="Complaints & resolution" kicker={<span className="inline-flex items-center gap-2">Concreting, illegal pruning, nails, dying transplants <SampleBadge /></span>}>
        <div className="grid gap-3 md:grid-cols-2">
          {x.grievances.map((g) => {
            const age = -daysFrom(g.filed);
            return (
              <div key={g.id} className="flex items-start justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-stone-200">
                <div>
                  <p className="font-semibold">{g.type}</p>
                  <p className="text-sm text-stone-600">{g.location}</p>
                  <p className="text-xs text-stone-500">{g.id} · filed {fmtDate(g.filed)}</p>
                </div>
                <div className="text-right">
                  <Pill>{g.stage}</Pill>
                  {g.stage !== "Resolved" && (
                    <p className={`mt-1 text-xs ${age > g.slaDays ? "font-semibold text-red-700" : "text-stone-500"}`}>
                      {age > g.slaDays ? `SLA missed by ${age - g.slaDays}d` : `${g.slaDays - age}d left in SLA`}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        id="officers"
        title="Corporations, ward designations & responsibilities"
        kicker="Listed by official designation and statutory duty only — no personal profiles."
        action={<Link href="/careers" className="text-sm font-semibold text-emerald-800 hover:underline">Forest &amp; arborist vacancies →</Link>}
      >
        {corp && (
          <div className="mb-4 rounded-2xl bg-emerald-50/70 p-4 text-sm ring-1 ring-emerald-200">
            <div className="flex flex-wrap items-center gap-2 font-semibold text-emerald-950">
              <Building2 size={16} className="text-emerald-700" />
              <span>Governing bodies · {corp.statutoryAct}</span>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {corp.corporations.map((co) => (
                <div key={co.name} className="rounded-xl bg-white p-3 ring-1 ring-emerald-100">
                  <p className="font-semibold text-stone-900">{co.name}</p>
                  <p className="text-xs text-stone-600">{co.role}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-emerald-900">{corp.authorityNote}</p>
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {roles.map((r) => (
            <div key={r.designation} className="flex flex-col justify-between rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{r.corporation}</p>
                <h3 className="mt-1 font-bold text-stone-900">{r.designation}</h3>
                <p className="text-xs text-stone-500">{r.office}</p>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-stone-700">
                  {r.responsibleFor.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <p className="mt-3 rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-600 ring-1 ring-stone-200">
                <strong className="text-stone-800">When to contact:</strong> {r.whenToContact}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-stone-500">
          Official notice portal: <ExtLink href={c.noticeSource.url}>{c.noticeSource.label}</ExtLink>
          {c.helpline && <> · Emergency helpline: <strong>{c.helpline}</strong></>}
        </p>
      </Section>
    </div>
  );
}
