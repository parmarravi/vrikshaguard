import Link from "next/link";
import { STATES, STATUS_META, VERIFICATION_META, stateStatus } from "@/data/states";
import { cx } from "@/lib/util";

export const metadata = { title: "States & Union Territories" };

export default function StatesPage() {
  const sorted = [...STATES].sort((a, b) => {
    const order = { "ward-map": 0, "law-reference": 1, "research-pending": 2 } as const;
    return order[stateStatus(a)] - order[stateStatus(b)] || a.name.localeCompare(b.name);
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">States & Union Territories</h1>
        <p className="mt-1 text-stone-600">All 28 states and 8 union territories, with how far each one is covered.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((s) => {
          const st = STATUS_META[stateStatus(s)];
          return (
            <Link key={s.slug} href={`/state/${s.slug}`} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200 hover:ring-emerald-300">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold">{s.name}</p>
                <span className="inline-flex items-center gap-1.5 text-xs text-stone-600"><span className="h-2.5 w-2.5 rounded-full" style={{ background: st.color }} />{st.short}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-stone-600">{s.laws[0].title}</p>
              <span className={cx("mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] ring-1", VERIFICATION_META[s.verification].tone)}>
                {VERIFICATION_META[s.verification].label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
