import Link from "next/link";
import EventsExplorer from "@/components/EventsExplorer";
import { Crumbs, SampleBadge } from "@/components/ui";
import { EVENTS } from "@/data/events";

export const metadata = { title: "Events: drives, walks and hearings" };

export default function EventsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Events" }]} />
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-4xl font-extrabold tracking-tight">Events</h1>
          <SampleBadge />
        </div>
        <p className="max-w-3xl text-stone-600">
          Planting drives, tiny-forest workshops, tree walks, census weekends and Tree Authority hearings. When live, NGOs verified with their NGO Darpan ID publish drives here directly, and hearings come from the authorities&apos; own calendars.
        </p>
      </div>
      <EventsExplorer events={EVENTS} />
      <div className="rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200">
        <p className="font-bold text-emerald-950">Running a drive?</p>
        <p className="mt-1 text-sm text-emerald-900">NGO self-publishing opens with the pilot. <Link href="/have-your-say" className="font-semibold underline">Register your interest</Link> and we&apos;ll get in touch.</p>
      </div>
    </div>
  );
}
