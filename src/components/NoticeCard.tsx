import Link from "next/link";
import { AlertTriangle, CalendarClock, Trees } from "lucide-react";
import type { Notice } from "@/lib/sample";
import { getCity } from "@/data/cities";
import { daysFrom, fmtDate } from "@/lib/util";
import { ExtLink, Pill, SampleBadge } from "./ui";
import OpinionWidget from "./OpinionWidget";
import ObjectionLetter from "./ObjectionLetter";

export default function NoticeCard({ n, showPlace = true, withOpinion = true }: { n: Notice; showPlace?: boolean; withOpinion?: boolean }) {
  const city = getCity(n.cityId)!;
  const left = daysFrom(n.objectionDeadline);
  return (
    <article className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
      <div className="flex flex-wrap items-center gap-2">
        <Pill>{n.status}</Pill>
        <span className="font-mono text-xs text-stone-500">{n.id}</span>
        <SampleBadge />
        {n.status === "Objections open" && (
          <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
            <CalendarClock size={14} /> {left === 0 ? "Last day today" : `${left} day${left === 1 ? "" : "s"} left to object`}
          </span>
        )}
      </div>
      <h3 className="mt-2 font-semibold text-stone-900">{n.project}</h3>
      {showPlace && (
        <p className="text-sm text-stone-500">
          <Link className="hover:underline" href={`/city/${n.cityId}/ward/${n.wardId}`}>{n.wardName}</Link> · {n.zone} · {n.cityName}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span className="inline-flex items-center gap-1.5"><Trees size={15} className="text-red-600" /><strong>{n.fell}</strong> to fell</span>
        <span className="inline-flex items-center gap-1.5"><Trees size={15} className="text-sky-600" /><strong>{n.transplant}</strong> to transplant</span>
        <span className="text-stone-500">Applicant: {n.applicant}</span>
      </div>
      <p className="mt-2 text-xs text-stone-500">
        {n.species.map((s) => `${s.name} × ${s.count}`).join(" · ")}
      </p>
      <p className="mt-2 text-xs text-stone-500">
        Published {fmtDate(n.published)} · Objections until {fmtDate(n.objectionDeadline)}
        {n.hearing && <> · Hearing {fmtDate(n.hearing)}</>} · Source: <ExtLink href={n.sourceUrl}>{n.sourceLabel}</ExtLink>
      </p>
      {n.issues.length > 0 && (
        <ul className="mt-3 space-y-1 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
          {n.issues.map((i) => (
            <li key={i} className="flex gap-1.5"><AlertTriangle size={13} className="mt-0.5 shrink-0" /> {i}</li>
          ))}
        </ul>
      )}
      {withOpinion && (
        <div className="mt-3 space-y-3">
          <OpinionWidget
            topic={`notice:${n.id}`}
            question="What do residents think of this proposal?"
            options={[
              { key: "oppose", label: "Oppose", color: "bg-red-500", base: n.opinion.oppose },
              { key: "review", label: "Needs independent review", color: "bg-amber-400", base: n.opinion.review },
              { key: "support", label: "Support", color: "bg-emerald-500", base: n.opinion.support },
            ]}
          />
          {n.status === "Objections open" && (
            <ObjectionLetter noticeId={n.id} project={n.project} wardName={n.wardName} cityName={n.cityName} authority={city.treeAuthority} deadline={fmtDate(n.objectionDeadline)} />
          )}
        </div>
      )}
    </article>
  );
}
