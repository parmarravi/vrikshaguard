import Link from "next/link";
import { Building2, Compass, GraduationCap } from "lucide-react";
import CareersExplorer from "@/components/CareersExplorer";
import { Crumbs, ExtLink, RealBadge, SampleBadge, Section } from "@/components/ui";
import { CITY_CORPORATIONS, OFFICIAL_CAREER_PORTALS, SAMPLE_VACANCIES, UPCOMING_CORPORATIONS } from "@/data/governance";
import { CITIES } from "@/data/cities";

export const metadata = { title: "Forest department careers & office vacancies" };

const PATHWAYS = [
  {
    icon: GraduationCap,
    title: "All-India & State Gazetted Cadre",
    desc: "Indian Forest Service (IFoS via UPSC) and State Forest Services (ACF / Range Forest Officer via MPSC, KPSC, TNPSC, UPPSC). Officers lead territorial divisions, Tree Officer benches, and urban forest cells.",
  },
  {
    icon: Compass,
    title: "Field Enforcement & Nursery Cadre",
    desc: "Forester, Forest Guard (Vanrakshak), and Wildlife Guard recruited by State Forest Departments and DSSSB/state boards — responsible for beat patrols, night-cutting response, and plantation survival.",
  },
  {
    icon: Building2,
    title: "Municipal Arborists, GIS & Expert Seats",
    desc: "Horticulture Inspectors, GIS / Sentinel-2 analysts (FSI, state GIS cells), and co-opted Botanist / Arborist independent expert seats on Municipal Tree Authorities.",
  },
];

export default function CareersPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-3">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Forest careers & vacancies" }]} />
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Vacancies in office &amp; Forest Department careers</h1>
        <p className="max-w-3xl text-stone-600">
          Urban tree protection depends on staffed Forest Departments, municipal Garden wings, and filled independent expert seats on Tree Authorities. Official recruitment portals below are real links; the vacancy board illustrates the roles tracked per department.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {PATHWAYS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <Icon className="text-emerald-700" size={22} />
            <h2 className="mt-3 font-bold text-stone-900">{title}</h2>
            <p className="mt-1 text-sm text-stone-600">{desc}</p>
          </div>
        ))}
      </section>

      <Section
        title="Vacancies &amp; vacant committee seats"
        kicker={<span className="inline-flex items-center gap-2">Filter by cadre or search by state &amp; qualification <SampleBadge /></span>}
      >
        <CareersExplorer items={SAMPLE_VACANCIES} />
      </Section>

      <Section
        title="Official Forest Department &amp; recruitment portals"
        kicker={<span className="inline-flex items-center gap-2">Always verify active notifications directly on the official portal <RealBadge label="Official links" /></span>}
      >
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-stone-200">
          <table className="w-full min-w-[780px] text-sm">
            <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
              <tr>
                <th className="p-3">Scope</th>
                <th className="p-3">Department / Authority</th>
                <th className="p-3">Key roles</th>
                <th className="p-3">Exam / Hiring body</th>
                <th className="p-3">Official portal</th>
              </tr>
            </thead>
            <tbody>
              {OFFICIAL_CAREER_PORTALS.map((p) => (
                <tr key={p.body} className="border-t border-stone-100 align-top">
                  <td className="p-3 font-semibold text-stone-800">{p.scope}</td>
                  <td className="p-3 font-medium">{p.body}</td>
                  <td className="p-3 text-stone-600">{p.roles}</td>
                  <td className="p-3 text-xs text-stone-500">{p.examBody}</td>
                  <td className="p-3 text-xs"><ExtLink href={p.url}>Visit portal</ExtLink></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="Municipal corporations &amp; urban tree authorities"
        kicker="Corporations mapped in VrikshaGuard and upcoming city corporations"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {CITIES.map((c) => {
            const corp = CITY_CORPORATIONS[c.id];
            return (
              <div key={c.id} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-stone-900">{c.name}</h3>
                  <Link href={`/city/${c.id}`} className="text-xs font-semibold text-emerald-800 hover:underline">View wards &amp; officers →</Link>
                </div>
                <p className="mt-1 text-xs text-stone-500">{corp?.statutoryAct}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-stone-700">
                  {corp?.corporations.map((co) => (
                    <li key={co.name}><strong>{co.name}:</strong> <span className="text-stone-600">{co.role}</span></li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          <p className="font-semibold text-stone-900">Upcoming city corporations ({UPCOMING_CORPORATIONS.length})</p>
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_CORPORATIONS.map((u) => (
              <p key={u.city} className="rounded-lg bg-stone-50 px-3 py-2 text-stone-700 ring-1 ring-stone-200">
                <strong>{u.city}</strong> ({u.state})<span className="block text-xs text-stone-500">{u.corporation}</span>
              </p>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
