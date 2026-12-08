import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Scale } from "lucide-react";
import GeoMap from "@/components/GeoMap";
import NoticeCard from "@/components/NoticeCard";
import { Crumbs, ExtLink, RealBadge, SampleBadge, Section } from "@/components/ui";
import { STATES, STATUS_META, VERIFICATION_META, getState, stateStatus, CENTRAL_REFERENCES } from "@/data/states";
import { CITIES, NEXT_CITIES } from "@/data/cities";
import { getWards, getZones } from "@/lib/geo";
import { allNotices } from "@/lib/sample";
import { cx } from "@/lib/util";

export const dynamicParams = false;
export const generateStaticParams = () => STATES.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: getState(slug)?.name };
}

export default async function StatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getState(slug);
  if (!s) notFound();
  const status = STATUS_META[stateStatus(s)];
  const cities = CITIES.filter((c) => c.state === s.slug);
  const next = NEXT_CITIES.filter((c) => c.state === s.slug);
  const notices = allNotices().filter((n) => n.stateSlug === s.slug && n.status === "Objections open").slice(0, 6);

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <Crumbs items={[{ href: "/", label: "India" }, { href: "/states", label: "States" }, { label: s.name }]} />
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight">{s.name}</h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium ring-1 ring-stone-200">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: status.color }} /> {status.label}
          </span>
        </div>
        <p className="max-w-3xl text-stone-600">{status.desc}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <Section title="Governing law" kicker={<span className={cx("inline-block rounded-full px-2 py-0.5 text-[11px] ring-1", VERIFICATION_META[s.verification].tone)}>{VERIFICATION_META[s.verification].label}</span>}>
            <ul className="space-y-2">
              {s.laws.map((l) => (
                <li key={l.title} className="flex gap-3 rounded-xl bg-white p-4 ring-1 ring-stone-200">
                  <Scale size={18} className="mt-0.5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-medium">{l.title}</p>
                    {l.note && <p className="text-sm text-stone-500">{l.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
            {s.editorNote && (
              <p className="mt-3 flex gap-2 rounded-xl bg-orange-50 p-3 text-sm text-orange-900 ring-1 ring-orange-200">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" /> {s.editorNote}
              </p>
            )}
          </Section>
          <Section title="Official portals">
            {s.portals.length ? (
              <ul className="space-y-2 text-sm">
                {s.portals.map((p) => (
                  <li key={p.url} className="rounded-xl bg-white p-3 ring-1 ring-stone-200">
                    <ExtLink href={p.url}>{p.label}</ExtLink>
                    <p className="text-xs text-stone-400">{p.url}</p>
                    {p.flag && <p className="mt-1 text-xs text-orange-700">{p.flag}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-xl bg-white p-4 text-sm text-stone-600 ring-1 ring-stone-200">
                Not listed yet. Know the right portal or law? <Link href="/have-your-say" className="font-semibold text-emerald-800 underline">Send it to us</Link>.
              </p>
            )}
            <p className="mt-3 text-xs text-stone-500">
              Central references: {CENTRAL_REFERENCES.map((r, i) => <span key={r.url}>{i > 0 && " · "}<ExtLink href={r.url}>{r.label}</ExtLink></span>)}
            </p>
          </Section>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between"><p className="text-sm font-semibold text-stone-700">State boundary</p><RealBadge label="Real boundary" /></div>
          <GeoMap url="/geo/india-states.json" keyProp="slug" colors={{ [s.slug]: "#15803d" }} focus={[s.slug]} highlight={s.slug} hrefBase="/state/" height={380} tiles />
        </div>
      </div>

      <Section title="Cities" kicker="Drill down to zones and wards">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <Link key={c.id} href={`/city/${c.id}`} className="rounded-2xl bg-white p-5 ring-1 ring-emerald-300 hover:shadow-md">
              <p className="text-lg font-bold">{c.name}</p>
              <p className="text-xs text-stone-500">{c.body}</p>
              <p className="mt-2 text-sm">{getZones(c.id).length} {c.zoneLabel.toLowerCase()}s · {getWards(c.id).length} {c.wardLabel.toLowerCase()}s</p>
              <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald-800">Open <ArrowRight size={14} /></p>
            </Link>
          ))}
          {next.map((c) => (
            <div key={c.name} className="rounded-2xl border border-dashed border-stone-300 p-5">
              <p className="text-lg font-bold text-stone-500">{c.name}</p>
              <p className="text-sm text-stone-500">Public ward boundaries exist. Onboarding next.</p>
            </div>
          ))}
          {!cities.length && !next.length && <p className="text-sm text-stone-500">No cities onboarded yet.</p>}
        </div>
      </Section>

      {notices.length > 0 && (
        <Section title={`Open notices in ${s.name}`} kicker={<SampleBadge />}>
          <div className="grid gap-4 lg:grid-cols-2">{notices.map((n) => <NoticeCard key={n.id} n={n} withOpinion={false} />)}</div>
        </Section>
      )}
    </div>
  );
}
