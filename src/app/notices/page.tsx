import { Suspense } from "react";
import NoticeExplorer from "@/components/NoticeExplorer";
import { SampleBadge } from "@/components/ui";
import { CITIES } from "@/data/cities";
import { allNotices } from "@/lib/sample";

export const metadata = { title: "Tree notices" };

export default function NoticesPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight">Tree-felling & transplant notices</h1>
          <SampleBadge />
        </div>
        <p className="mt-1 max-w-3xl text-stone-600">
          One feed for every mapped city. When live, notices are collected daily from official municipal and forest-department portals, with a link back to the original.
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-stone-500">Loading…</p>}>
        <NoticeExplorer notices={allNotices()} cities={CITIES.map((c) => ({ id: c.id, name: c.name }))} />
      </Suspense>
    </div>
  );
}
