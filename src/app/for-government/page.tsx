import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "For government" };

const BENEFITS = [
  ["One register, every ward", "A ward-level digital tree register with persistent tree IDs, in line with the cadastres used by Singapore (Trees.sg), NYC, Berlin and Paris."],
  ["Notices people actually see", "Publish each felling/transplant notice once. It appears on the ward page, in the city and state feeds, and as alerts to subscribed residents."],
  ["Structured objections", "Objections arrive tagged by legal ground and notice ID, with receipts. Hearings get a clean summary instead of a pile of letters."],
  ["Public opinion before the hearing", "Verified residents' views on each proposal, shown alongside the technical report. A signal, not a veto."],
  ["Transplant accountability", "Day-0 to 3-year inspection timeline for every transplanted tree. Contractor scorecards by survival rate support deposit decisions."],
  ["Lower RTI load", "Surveys, minutes and inspection reports published by default reduce repetitive RTI applications."],
];

const PILOT = [
  ["Weeks 1–4", "Onboard one corporation: ward map, Tree Authority roster, notice upload screen for staff, public ward pages."],
  ["Weeks 5–8", "Objection filing with receipts, public opinion with OTP verification, removal-request disclosure."],
  ["Weeks 9–12", "Transplant ledger with inspection reminders, complaint tracker with SLAs, open-data exports."],
  ["After 12 weeks", "Joint review with the corporation; replicate state-wide using the same template."],
];

export default function ForGov() {
  return (
    <div className="space-y-10">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">Proposal for municipal corporations & forest departments</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight">A ward-level tree register the public can trust</h1>
        <p className="mt-3 text-lg text-stone-600">
          VrikshaGuard is built by citizens and offered to Tree Authorities as their official transparency layer. It works with the existing state tree acts; nothing in the statutory process changes. It just becomes visible.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
            <CheckCircle2 className="text-emerald-700" size={20} />
            <p className="mt-2 font-semibold">{t}</p>
            <p className="mt-1 text-sm text-stone-600">{d}</p>
          </div>
        ))}
      </div>
      <div>
        <h2 className="text-lg font-bold">12-week pilot in one corporation</h2>
        <ol className="mt-3 grid gap-3 md:grid-cols-4">
          {PILOT.map(([w, d], i) => (
            <li key={w} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
              <p className="text-xs font-bold text-emerald-700">{i + 1}. {w}</p>
              <p className="mt-1 text-sm text-stone-700">{d}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          <p className="font-semibold">What we ask from the authority</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-600">
            <li>Current ward and zone boundaries (GIS)</li>
            <li>A nominated officer to upload notices or approve automated ones</li>
            <li>Tree census data where it exists</li>
            <li>An official email for objections and complaints</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
          <p className="font-semibold">Built for government standards</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-600">
            <li>Open-source code; can be hosted on NIC / MeghRaj cloud</li>
            <li>Data stays with the authority; open data published as GeoJSON / CSV</li>
            <li>Hindi and regional-language interface (planned)</li>
            <li>Accessibility to GIGW guidelines (planned audit)</li>
          </ul>
        </div>
      </div>
      <div className="rounded-3xl bg-emerald-900 p-8 text-emerald-50">
        <p className="text-2xl font-bold">See what residents think of this proposal</p>
        <p className="mt-1 text-emerald-200">Public feedback on the portal itself is collected on the Have your say page.</p>
        <Link href="/have-your-say" className="mt-4 inline-block rounded-xl bg-white px-5 py-3 font-semibold text-emerald-900">Have your say</Link>
      </div>
    </div>
  );
}
