"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/data/videos";
import { cx } from "@/lib/util";

/** Loads only a thumbnail until clicked, then swaps in a privacy-enhanced YouTube player. */
export default function VideoCard({ v, large = false }: { v: Video; large?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <figure className={cx("group overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200", large && "lg:flex lg:flex-col")}>
      <div className="relative aspect-video bg-stone-900">
        {on ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setOn(true)} className="absolute inset-0 h-full w-full" aria-label={`Play video: ${v.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${v.id}/${large ? "maxresdefault" : "hqdefault"}.jpg`}
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`; }}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition group-hover:scale-[1.02] group-hover:opacity-100"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
            <span className={cx("absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber-400 text-emerald-950 shadow-xl transition group-hover:scale-110", large ? "h-20 w-20" : "h-14 w-14")}>
              <Play size={large ? 30 : 22} className="ml-1" fill="currentColor" />
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white">{v.topic} · {v.lang}</span>
          </button>
        )}
      </div>
      <figcaption className={cx("p-4", large && "lg:flex-1")}>
        <p className={cx("font-bold leading-snug text-stone-900", large ? "text-xl" : "text-base")}>{v.title}</p>
        <p className="mt-0.5 text-xs font-medium text-emerald-800">{v.channel}</p>
        <p className="mt-2 text-sm text-stone-600">{v.blurb}</p>
      </figcaption>
    </figure>
  );
}
