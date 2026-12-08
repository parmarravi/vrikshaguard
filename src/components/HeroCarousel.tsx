"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Scene, { type SceneKind } from "./Scene";
import { cx } from "@/lib/util";

export interface Slide {
  id: string;
  kicker: string;
  title: string;
  body: string;
  meta?: string;
  cta: { label: string; href: string };
  cta2?: { label: string; href: string };
  scene: SceneKind;
  sample?: boolean;
}

export default function HeroCarousel({ slides, interval = 7000 }: { slides: Slide[]; interval?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = (i + slides.length) % slides.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  }, [slides.length]);

  // keep index in sync with manual swipes
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIdx(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!playing || hover || reduce) return;
    const t = setTimeout(() => go(idx + 1), interval);
    return () => clearTimeout(t);
  }, [idx, playing, hover, interval, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Events and campaigns"
      className="relative overflow-hidden rounded-[28px] bg-emerald-950"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(idx + 1);
        if (e.key === "ArrowLeft") go(idx - 1);
      }}
    >
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, i) => (
          <article
            key={s.id}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== idx}
            className="relative h-[600px] w-full min-w-0 shrink-0 snap-start sm:h-[520px]"
          >
            <Scene kind={s.scene} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/60 to-transparent sm:via-emerald-950/45" />
            <div className="relative flex h-full max-w-2xl flex-col justify-end gap-3 p-6 pb-28 text-white sm:justify-center sm:gap-4 sm:p-12 sm:pb-20">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">{s.kicker}</span>
                {s.sample && <span className="rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-amber-950">Sample event</span>}
              </div>
              <h2 className="text-[28px] font-extrabold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">{s.title}</h2>
              <p className="max-w-xl text-base text-emerald-50/90 sm:text-lg">{s.body}</p>
              {s.meta && <p className="text-sm font-medium text-amber-200">{s.meta}</p>}
              <div className="flex flex-wrap gap-3 pt-1">
                <Link tabIndex={i === idx ? 0 : -1} href={s.cta.href} className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-emerald-950 shadow-lg shadow-black/20 transition hover:bg-amber-300">
                  {s.cta.label}
                </Link>
                {s.cta2 && (
                  <Link tabIndex={i === idx ? 0 : -1} href={s.cta2.href} className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/40 backdrop-blur transition hover:bg-white/20">
                    {s.cta2.label}
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-6 pb-12 sm:px-12">
        <div className="flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}: ${s.title}`}
              aria-current={i === idx}
              className={cx("h-2.5 rounded-full transition-all", i === idx ? "w-8 bg-amber-400" : "w-2.5 bg-white/50 hover:bg-white/80")}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25">
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button onClick={() => go(idx - 1)} aria-label="Previous slide" className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><ChevronLeft size={18} /></button>
          <button onClick={() => go(idx + 1)} aria-label="Next slide" className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}
