import Link from "next/link";
import {
  ArrowRight, BookOpenText, Trees, Building2, CalendarDays, FileText, HandHeart, MapPinned, Megaphone, Siren, Sprout, Users,
} from "lucide-react";
import HeroCarousel, { type Slide } from "@/components/HeroCarousel";
import EventCard from "@/components/EventCard";
import VideoCard from "@/components/VideoCard";
import GeoMap from "@/components/GeoMap";
import SearchBox from "@/components/SearchBox";
import { EVENTS } from "@/data/events";
import { PLACES } from "@/data/places";
import PlaceCard from "@/components/PlaceCard";
import { VIDEOS, PLANTING_STEPS } from "@/data/videos";
import { STATES, STATUS_META, stateStatus } from "@/data/states";
import { CITIES } from "@/data/cities";
import { getWards } from "@/lib/geo";
import { allNotices } from "@/lib/sample";
import { searchIndex } from "@/lib/search";
import { AqiTile, LiveBadge } from "@/components/LiveAqi";
import { AQI_CITIES } from "@/data/aqiCities";
import { daysFrom, fmtDate } from "@/lib/util";

const Bleed = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <section className={`relative left-1/2 w-screen -translate-x-1/2 ${className ?? ""}`}>
    <div className="mx-auto max-w-7xl px-4">{children}</div>
  </section>
);

const QUICK = [
  { href: "#find-ward", icon: MapPinned, t: "Find your ward", d: "Notices & trees near you" },
  { href: "/notices", icon: FileText, t: "Object to a notice", d: "Draft it in one minute" },
  { href: "/events", icon: CalendarDays, t: "Join a drive", d: "Plant, walk, count trees" },
  { href: "/learn", icon: Sprout, t: "Learn to plant", d: "Videos & native species" },
  { href: "/city/mumbai/ward/r-s#notices", icon: Siren, t: "Report cutting", d: "Illegal felling, now" },
  { href: "/explore", icon: Trees, t: "Explore & safari", d: "Parks, forests, wildlife" },
];

export default function Home() {
  const notices = allNotices();
  const open = notices.filter((n) => n.status === "Objections open");
  const closingThisWeek = open.filter((n) => daysFrom(n.objectionDeadline) <= 7);
  const trees = open.reduce((s, n) => s + n.fell + n.transplant, 0);
  const wardCount = CITIES.reduce((n, c) => n + getWards(c.id).length, 0);
  const lawCount = STATES.filter((s) => s.verification !== "not-researched").length;
  const upcoming = EVENTS.slice(0, 4);
  const [e1, e2, e3] = EVENTS;
  const colors = Object.fromEntries(STATES.map((s) => [s.slug, STATUS_META[stateStatus(s)].color]));
  const tooltips = Object.fromEntries(STATES.map((s) => [s.slug, STATUS_META[stateStatus(s)].label]));

  const slides: Slide[] = [
    {
      id: "tiny-forest", kicker: `${e1.kind} · ${e1.city}`, title: e1.title, body: e1.blurb,
      meta: `${fmtDate(e1.date)} · ${e1.time} · ${e1.place}`, cta: { label: "See all events", href: "/events" },
      cta2: { label: "Watch how it's done", href: "/learn" }, scene: "forest", sample: true,
    },
    {
      id: "objections", kicker: "Objection windows · all cities", title: `${closingThisWeek.length} tree notices close for objections this week`,
      body: `${trees.toLocaleString("en-IN")} trees are in notices still open for objections. Read them, vote, and draft a proper objection before the deadline.`,
      cta: { label: "Read open notices", href: "/notices" }, cta2: { label: "How objections work", href: "/laws" }, scene: "notice", sample: true,
    },
    {
      id: "safari", kicker: "Explore green India", title: "Winter is safari season: tigers, rhinos, lions and mangroves",
      body: "From Corbett and Kaziranga to Gir and the Sundarbans, plus the city parks and forests on your doorstep. Plan a trip that keeps them wild.",
      cta: { label: "Explore parks & safaris", href: "/explore" }, cta2: { label: "City parks near you", href: "/explore#city-parks" }, scene: "canopy",
    },
    {
      id: "census", kicker: `${e2.kind} · ${e2.city}`, title: e2.title, body: e2.blurb,
      meta: `${fmtDate(e2.date)} · ${e2.time} · ${e2.place}`, cta: { label: "Join the census", href: "/events" }, scene: "city", sample: true,
    },
    {
      id: "voice", kicker: "Public consultation", title: "Should your city publish every tree decision, ward by ward?",
      body: "VrikshaGuard is being proposed to municipal tree authorities. Your vote goes into that proposal.",
      cta: { label: "Have your say", href: "/have-your-say" }, cta2: { label: "Read the proposal", href: "/for-government" }, scene: "voice",
    },
    {
      id: "walk", kicker: `${e3.kind} · ${e3.city}`, title: e3.title, body: e3.blurb,
      meta: `${fmtDate(e3.date)} · ${e3.time} · ${e3.place}`, cta: { label: "See all events", href: "/events" }, scene: "canopy", sample: true,
    },
  ];

  const [featured, ...rest] = VIDEOS;

  return (
    <div className="space-y-16">
      {/* HERO */}
      <div>
        <HeroCarousel slides={slides} />
        <nav aria-label="Quick actions" className="relative z-10 mx-3 -mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-stone-200 shadow-xl shadow-emerald-950/10 ring-1 ring-stone-200 sm:mx-8 sm:grid-cols-3 lg:grid-cols-6">
          {QUICK.map(({ href, icon: Icon, t, d }) => (
            <Link key={t} href={href} className="group flex items-start gap-3 bg-white p-4 transition hover:bg-emerald-50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-800 transition group-hover:bg-emerald-800 group-hover:text-white">
                <Icon size={20} />
              </span>
              <span>
                <span className="block text-sm font-bold text-stone-900">{t}</span>
                <span className="block text-xs text-stone-500">{d}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>

      {/* FIND YOUR WARD */}
      <section id="find-ward" className="scroll-mt-24 grid items-center gap-6 rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-stone-900">What&apos;s happening to the trees on your street?</h2>
          <p className="mt-2 text-stone-600">Search your area to see felling notices, removal requests and transplanted trees in your ward, and what your neighbours think of them.</p>
        </div>
        <div className="space-y-3">
          <SearchBox items={searchIndex()} placeholder="Search a ward, area or city, e.g. Kandivali, Aundh, Koramangala" />
          <div className="flex flex-wrap gap-2 text-sm">
            {CITIES.map((c) => (
              <Link key={c.id} href={`/city/${c.id}`} className="rounded-full bg-stone-100 px-3 py-1.5 font-medium text-stone-700 hover:bg-emerald-100 hover:text-emerald-900">{c.name}</Link>
            ))}
            <Link href="/states" className="rounded-full px-3 py-1.5 font-semibold text-emerald-800 hover:underline">All states →</Link>
          </div>
        </div>
      </section>

      {/* AIR NOW */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-sky-700">Air quality right now <LiveBadge /></p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">How&apos;s the air in your city?</h2>
          </div>
          <Link href="/air" className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-sky-900 ring-1 ring-stone-300 hover:ring-sky-500">
            All cities & indoor air guide <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AQI_CITIES.slice(0, 8).map((c) => (
            <AqiTile key={c.name} name={c.name} lat={c.lat} lon={c.lon} href={c.cityId ? `/city/${c.cityId}` : "/air"} />
          ))}
        </div>
        <p className="mt-2 text-xs text-stone-500">Indian AQI estimated from 24-hour PM2.5 and PM10 (CAMS model via Open-Meteo). Official station data: CPCB.</p>
      </section>

      {/* EVENTS */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-emerald-700">What&apos;s happening</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Upcoming drives, walks and hearings</h2>
          </div>
          <Link href="/events" className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-emerald-900 ring-1 ring-stone-300 hover:ring-emerald-500">
            All events <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((e) => <EventCard key={e.id} e={e} />)}
        </div>
      </section>

      {/* LEARN */}
      <Bleed className="bg-[#eef4ea] py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-emerald-700">Learn to plant</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Plant it right, and it lives for a hundred years</h2>
            <p className="mt-2 text-stone-600">Half of city saplings die from avoidable mistakes. These short videos show how to plant a single tree properly, and how to grow a dense native Miyawaki forest.</p>
          </div>
          <Link href="/learn" className="inline-flex items-center gap-1 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-950">
            All videos & guides <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <VideoCard v={featured} large />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {rest.slice(0, 2).map((v) => <VideoCard key={v.id} v={v} />)}
          </div>
        </div>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {PLANTING_STEPS.map((s, i) => (
            <li key={s.t} className="rounded-2xl bg-white p-4 ring-1 ring-emerald-900/10">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-800 text-sm font-bold text-white">{i + 1}</span>
              <p className="mt-3 font-bold text-stone-900">{s.t}</p>
              <p className="mt-1 text-sm text-stone-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </Bleed>

      {/* EXPLORE */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-emerald-700">Explore green India</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Parks, forests and safaris worth the journey</h2>
            <p className="mt-2 text-stone-600">India protects tigers, rhinos, lions and the world&apos;s largest mangrove forest, and some of its best forests sit inside its cities. Visit, and help keep them standing.</p>
          </div>
          <Link href="/explore" className="inline-flex items-center gap-1 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-emerald-900 ring-1 ring-stone-300 hover:ring-emerald-500">
            All {PLACES.length} places <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {["corbett", "kaziranga", "sgnp", "lalbagh"].map((id) => <PlaceCard key={id} p={PLACES.find((x) => x.id === id)!} />)}
        </div>
        <p className="mt-3 text-xs text-stone-500">Timings, fees and safari zones change every season, and most core zones close in the monsoon. Always book on the official forest-department portal.</p>
      </section>

      {/* TRANSPARENCY DASHBOARD */}
      <section className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-emerald-950 p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm font-bold text-amber-300">Pan-India transparency dashboard</p>
          <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Every state. Every city. Down to the ward.</h2>
          <p className="mt-3 text-emerald-100/80">Real state and ward boundaries, state tree laws, open felling notices, transplant survival and public opinion, all in one place and open for anyone to check.</p>
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
            {[
              { k: "States & UTs", v: STATES.length, s: `${lawCount} with law listed` },
              { k: "Wards mapped", v: wardCount, s: `${CITIES.length} cities` },
              { k: "Open notices", v: open.length, s: "Sample data" },
              { k: "Trees in open notices", v: trees.toLocaleString("en-IN"), s: "Sample data" },
            ].map((x) => (
              <div key={x.k} className="bg-emerald-950 p-4">
                <dt className="text-xs text-emerald-200/70">{x.k}</dt>
                <dd className="mt-1 text-3xl font-extrabold tabular-nums">{x.v}</dd>
                <dd className={`text-xs ${x.s === "Sample data" ? "text-amber-300" : "text-emerald-200/60"}`}>{x.s}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-amber-300">
              Open the dashboard <ArrowRight size={16} />
            </Link>
            <Link href="/transparency" className="rounded-xl px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/10">What&apos;s real vs sample</Link>
          </div>
        </div>
        <div className="rounded-2xl bg-white/95 p-2">
          <GeoMap url="/geo/india-states.json" keyProp="slug" colors={colors} tooltips={tooltips} hrefBase="/state/" tiles={false} height={440} />
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section>
        <h2 className="font-display text-3xl font-extrabold tracking-tight">Built for everyone who cares for a city&apos;s trees</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            { icon: Users, t: "Residents", d: "Get alerts for your ward, vote on proposals, file objections and log the trees you plant.", href: "/have-your-say", cta: "Have your say" },
            { icon: HandHeart, t: "NGOs & volunteers", d: "Publish plantation drives directly, recruit volunteers and show survival of every sapling you plant.", href: "/events", cta: "See events" },
            { icon: Building2, t: "Municipal & forest departments", d: "A ready-made ward-level tree register that makes every decision visible and reduces RTI load.", href: "/for-government", cta: "Read the proposal" },
          ].map(({ icon: Icon, t, d, href, cta }) => (
            <Link key={t} href={href} className="group rounded-3xl bg-white p-6 ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg">
              <Icon size={26} className="text-emerald-700" />
              <p className="mt-4 text-lg font-bold">{t}</p>
              <p className="mt-1 text-sm text-stone-600">{d}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-800">{cta} <ArrowRight size={14} className="transition group-hover:translate-x-0.5" /></p>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-amber-50 p-6 ring-1 ring-amber-200 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <Megaphone className="mt-1 shrink-0 text-amber-700" />
          <div>
            <p className="font-bold text-stone-900">Know a felling notice we haven&apos;t listed, or a law we got wrong?</p>
            <p className="text-sm text-stone-600">This is a public prototype. Every correction makes it more useful for the next person.</p>
          </div>
        </div>
        <Link href="/have-your-say" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white">
          <BookOpenText size={16} /> Send a correction
        </Link>
      </section>
    </div>
  );
}
