import Link from "next/link";
import { ChevronRight, ExternalLink, FlaskConical } from "lucide-react";
import { cx } from "@/lib/util";

export function SampleBadge({ label = "Sample data", className }: { label?: string; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800 ring-1 ring-amber-300", className)}
      title="Illustrative data, not from an official source yet. See the Transparency page.">
      <FlaskConical size={11} /> {label}
    </span>
  );
}

export function RealBadge({ label = "Real data" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-800 ring-1 ring-emerald-300">
      ● {label}
    </span>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-stone-500">
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i > 0 && <ChevronRight size={14} className="text-stone-300" />}
          {it.href ? <Link href={it.href} className="hover:text-emerald-800 hover:underline">{it.label}</Link> : <span className="font-medium text-stone-800">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function Stat({ label, value, sub, sample, real, realLabel = "Satellite" }: { label: string; value: React.ReactNode; sub?: string; sample?: boolean; real?: boolean; realLabel?: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</p>
        {sample && <SampleBadge label="Sample" />}
        {real && <RealBadge label={realLabel} />}
      </div>
      <p className="mt-1 text-2xl font-bold tabular-nums text-stone-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-stone-500">{sub}</p>}
    </div>
  );
}

export function Section({ title, kicker, action, children, id }: { title: string; kicker?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-32">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-stone-900">{title}</h2>
          {kicker && <div className="mt-0.5 text-sm text-stone-500">{kicker}</div>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ExtLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cx("inline-flex items-center gap-1 text-emerald-800 hover:underline", className)}>
      {children} <ExternalLink size={12} />
    </a>
  );
}

export const STATUS_TONE: Record<string, string> = {
  "Objections open": "bg-emerald-100 text-emerald-800",
  "Hearing scheduled": "bg-sky-100 text-sky-800",
  "Decision pending": "bg-stone-200 text-stone-700",
  "On hold": "bg-amber-100 text-amber-800",
  Approved: "bg-red-100 text-red-700",
  Healthy: "bg-emerald-100 text-emerald-800",
  Stressed: "bg-amber-100 text-amber-800",
  Critical: "bg-orange-100 text-orange-800",
  Dead: "bg-red-100 text-red-700",
  Reported: "bg-red-100 text-red-700",
  Assigned: "bg-amber-100 text-amber-800",
  Inspected: "bg-sky-100 text-sky-800",
  Resolved: "bg-emerald-100 text-emerald-800",
};

export function Pill({ children }: { children: string }) {
  return <span className={cx("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", STATUS_TONE[children] ?? "bg-stone-100 text-stone-700")}>{children}</span>;
}

export const ZONE_COLORS = ["#15803d", "#0e7490", "#7c3aed", "#b45309", "#be185d", "#4d7c0f", "#1d4ed8", "#a16207", "#0f766e", "#9333ea", "#c2410c", "#047857", "#4338ca", "#be123c", "#65a30d", "#0369a1"];
