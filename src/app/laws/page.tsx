import Link from "next/link";
import { CENTRAL_REFERENCES, STATES, VERIFICATION_META } from "@/data/states";
import { ExtLink } from "@/components/ui";
import { cx } from "@/lib/util";

export const metadata = { title: "Tree laws by state" };

const RIGHTS = [
  ["Notice before felling", "Most state tree acts require the authority to publish a notice and invite objections before permitting felling in urban areas."],
  ["Right to object", "Any resident can file a written objection within the notice period, giving reasons. Ask for an acknowledgement."],
  ["Right to information", "Under the RTI Act, 2005 you can ask for the tree survey, inspection report and minutes of the Tree Authority meeting."],
  ["Compensatory planting", "Permissions usually come with conditions to plant or transplant trees. Those conditions are enforceable and can be checked."],
  ["Report illegal cutting", "Felling without permission is an offence under state tree acts. Report it to the Tree Officer or police with photos and location."],
];

export default function LawsPage() {
  const researched = STATES.filter((s) => s.verification !== "not-researched");
  const pending = STATES.filter((s) => s.verification === "not-researched");
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Tree laws by state</h1>
        <p className="mt-1 max-w-3xl text-stone-600">
          Urban trees in India are protected by state laws, not one national law. This table is a starting point from project research. It has <strong>not yet been legally reviewed</strong>; always read the bare act on India Code.
        </p>
      </div>

      <section className="grid gap-3 md:grid-cols-5">
        {RIGHTS.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
            <p className="font-semibold text-emerald-900">{t}</p>
            <p className="mt-1 text-sm text-stone-600">{d}</p>
          </div>
        ))}
      </section>

      <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-stone-200">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr><th className="p-3">State / UT</th><th className="p-3">Law(s)</th><th className="p-3">Official portals</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody>
            {researched.map((s) => (
              <tr key={s.slug} className="border-t border-stone-100 align-top">
                <td className="p-3 font-semibold"><Link href={`/state/${s.slug}`} className="hover:underline">{s.name}</Link></td>
                <td className="p-3">
                  {s.laws.map((l) => (
                    <p key={l.title} className="mb-1">{l.title}{l.note && <span className="text-xs text-stone-500"> · {l.note}</span>}</p>
                  ))}
                  {s.editorNote && <p className="mt-1 text-xs text-orange-700">{s.editorNote}</p>}
                </td>
                <td className="p-3 text-xs">{s.portals.map((p) => <p key={p.url}><ExtLink href={p.url}>{p.label}</ExtLink></p>)}</td>
                <td className="p-3"><span className={cx("inline-block rounded-full px-2 py-0.5 text-[11px] ring-1", VERIFICATION_META[s.verification].tone)}>{VERIFICATION_META[s.verification].label}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
        <p className="font-semibold">Not researched yet ({pending.length})</p>
        <p className="mt-1 text-sm text-stone-600">{pending.map((s) => s.name).join(" · ")}</p>
        <p className="mt-3 text-sm text-stone-600">
          Central references: {CENTRAL_REFERENCES.map((r, i) => <span key={r.url}>{i > 0 && " · "}<ExtLink href={r.url}>{r.label}</ExtLink></span>)}
        </p>
      </div>
    </div>
  );
}
