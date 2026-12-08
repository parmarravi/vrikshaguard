import Link from "next/link";
import { BatteryCharging, Briefcase, Building2, Bus, CookingPot, Droplets, Factory, Fan, Flame, HardHat, Layers, Leaf, Paintbrush, Radio, Recycle, ShieldCheck, Sparkles, Sun, Trees, Wind } from "lucide-react";
import { AqiTile, LiveBadge } from "@/components/LiveAqi";
import PollutionLungRisk from "@/components/PollutionLungRisk";
import VideoCard from "@/components/VideoCard";
import Scene from "@/components/Scene";
import { Crumbs, ExtLink } from "@/components/ui";
import { AQI_CITIES } from "@/data/aqiCities";
import { AIR_VIDEOS } from "@/data/videos";
import { META, type AqiCategory } from "@/lib/aqi";

export const metadata = { title: "Air quality: live & indoor air guide" };

const SCALE: [AqiCategory, string][] = [
  ["Good", "0–50"], ["Satisfactory", "51–100"], ["Moderate", "101–200"], ["Poor", "201–300"], ["Very poor", "301–400"], ["Severe", "401–500"],
];

const STEPS = [
  {
    icon: Flame, t: "1. Stop pollution at the source",
    d: "This is usually the single most effective step. Don't burn incense, dhoop, mosquito coils or camphor in closed rooms, and never smoke indoors. Skip aerosol air fresheners, which add chemicals rather than remove them. Store paints, thinners and pesticides outside living areas.",
  },
  {
    icon: CookingPot, t: "2. Make the kitchen breathe",
    d: "Frying and tadka release large bursts of fine particles. Run a chimney or exhaust fan that vents outside (not a recirculating one) while cooking and for 10–15 minutes after, cook with lids on, and keep a window open. If anyone still cooks on wood, coal or kerosene, switching to LPG or electric is the biggest health gain in the house.",
  },
  {
    icon: Wind, t: "3. Ventilate at the right time",
    d: "Fresh air dilutes indoor pollution, but only when the outside air is cleaner. Check the live AQI above before opening windows. On Poor-to-Severe days, keep windows shut during the worst hours and ventilate briefly when it improves. Use bathroom and kitchen exhausts every day.",
  },
  {
    icon: Fan, t: "4. Filter with a true HEPA purifier",
    d: "A HEPA purifier is the most reliable way to cut PM2.5 indoors. Pick one sized for the room by its CADR rating, run it with doors and windows closed, put it in the bedroom first, and replace filters on schedule. Avoid ozone-generating 'ionisers'.",
  },
  {
    icon: Sparkles, t: "5. Keep dust down",
    d: "Wet-mop floors and damp-dust surfaces instead of dry sweeping, which throws fine dust back into the air. Use door mats, take shoes off inside, and wash curtains and bedding regularly.",
  },
  {
    icon: Droplets, t: "6. Beat damp and mould",
    d: "Fix leaks quickly, run exhausts after bathing, and dry clothes in ventilated spaces. Mould spores trigger asthma and allergies, especially through the monsoon.",
  },
  {
    icon: ShieldCheck, t: "7. Protect people on bad-air days",
    d: "Children, older adults, pregnant women and people with asthma, COPD or heart disease feel it first. On Very poor and Severe days, move exercise indoors and wear a well-fitted N95 mask outside. Cloth masks do little against PM2.5.",
  },
];

const SUSTAINABLE_BUILDING = [
  {
    icon: Wind,
    t: "Cross-ventilation & road-away intakes",
    d: "Orient windows and ventilation shafts to draw air from green courtyards rather than traffic corridors, reducing indoor NO2 and road-dust infiltration while flushing stale CO2.",
  },
  {
    icon: Trees,
    t: "Multi-tier native tree & shrub buffers",
    d: "Dense perimeter planting (shrubs + mid-storey + tall canopy like Neem, Peepal, Ashoka) between streets and facades intercepts particulate dust and cuts micro-heat by 2–4 °C.",
  },
  {
    icon: Paintbrush,
    t: "Zero-VOC paints, adhesives & finishes",
    d: "Conventional paints, varnishes, and engineered-wood glues off-gas formaldehyde and VOCs indoors for months. Certified low-/zero-VOC materials eliminate that baseline chemical load.",
  },
  {
    icon: Sun,
    t: "Cool roofs, shading & passive cooling",
    d: "High-albedo or vegetated roofs and deep chhajjas lower indoor temperatures passively, cutting continuous AC recirculation and fossil-fuel peak electricity demand.",
  },
  {
    icon: Building2,
    t: "Filtered fresh-air (MERV-13 / ERV) & ducted exhaust",
    d: "Vent kitchen and bath exhausts directly outdoors and bring fresh air through MERV-13 or HEPA pre-filters so homes stay oxygenated even on Poor-to-Severe AQI days.",
  },
  {
    icon: Layers,
    t: "Permeable setbacks & living soil",
    d: "Replacing edge-to-edge concrete around buildings with permeable pavers and uncompacted soil stops dust resuspension, recharges groundwater, and keeps mature root zones alive.",
  },
];

const OUTDOOR_SOLUTIONS = [
  {
    icon: Trees,
    t: "Protect mature canopy & de-concretise streets",
    d: "Keep existing large trees standing, free their root zones from concrete and paver blocks, and plant multi-storey roadside green buffers that trap coarse road dust and cool streets.",
  },
  {
    icon: HardHat,
    t: "Enforce construction & road-dust control",
    d: "Require windshields, wheel-washing, covered debris trucks, and wet/vacuum road sweeping instead of dry brooming, which throws settled PM10 and PM2.5 back into the air.",
  },
  {
    icon: Bus,
    t: "Shift to public transit & clean last-mile mobility",
    d: "Expand reliable metro, electric bus, and safe walking/cycling corridors while electrifying commercial 2- and 3-wheelers and freight vans that dominate urban tailpipe emissions.",
  },
  {
    icon: Recycle,
    t: "End open leaf, waste & biomass burning",
    d: "Compost municipal park and garden litter at the ward level instead of burning dry leaves, stop open garbage fires, and transition street vendors from coal/wood to clean cooking fuels.",
  },
  {
    icon: Factory,
    t: "Clean industrial stacks & retire diesel gensets",
    d: "Enforce real-time Continuous Emissions Monitoring (CEMS) on brick kilns and factories around city airsheds, and replace diesel backup generators with solar + battery storage.",
  },
  {
    icon: Radio,
    t: "Hyperlocal sensors & rapid hotspot alerts",
    d: "Pair official CPCB stations with ward-level PM2.5 sensors so municipal inspectors and citizens can spot and stop local burning or construction dust spikes in hours.",
  },
];

const CORPORATE_ACTIONS = [
  {
    icon: Trees,
    t: "Adopt ward groves with multi-year survival funding",
    d: "Under CSR Schedule VII, fund 3–5 years of watering, soil care, and public survival audits for native plantations through verified NGOs and municipal Tree Authorities—not one-day photo drives.",
  },
  {
    icon: Bus,
    t: "Electrify employee shuttles, cabs & delivery fleets",
    d: "Transition office transport and last-mile logistics to EVs, subsidise metro/rail passes for staff, and enable hybrid/remote work during Very Poor and Severe AQI days.",
  },
  {
    icon: BatteryCharging,
    t: "Phase out campus diesel generators (DGs)",
    d: "Replace polluting backup diesel gensets at IT parks, factories, and malls with rooftop solar, green open-access power purchase agreements (PPAs), and battery storage.",
  },
  {
    icon: Building2,
    t: "Mandate green-building & low-dust vendor clauses",
    d: "Require IGBC/GRIHA standards, zero-VOC interiors, MERV-13/HEPA fresh-air filtration in workplaces, and strict dust-suppression rules in every construction or facilities contract.",
  },
  {
    icon: ShieldCheck,
    t: "Sponsor community air monitors & clean-air rooms",
    d: "Deploy calibrated outdoor AQI sensors around campuses, schools, and transit hubs, and support HEPA-filtered classrooms or outdoor-worker rest shelters during peak winter smog.",
  },
  {
    icon: Briefcase,
    t: "Disclose air & canopy impact in BRSR / ESG reports",
    d: "Publish fleet emissions, Scope 1–3 air-pollutant reductions, and verified local tree survival metrics alongside municipal ward dashboards to drive industry accountability.",
  },
];

export default function AirPage() {
  return (
    <div className="space-y-14">
      <section className="relative overflow-hidden rounded-[28px] bg-sky-950 text-white">
        <Scene kind="monsoon" className="absolute inset-0 h-full w-full opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-950/95 via-sky-950/70 to-sky-950/20" />
        <div className="relative max-w-2xl space-y-4 p-6 py-12 sm:p-12">
          <div className="[&_a]:!text-sky-100 [&_span]:!text-white"><Crumbs items={[{ href: "/", label: "Home" }, { label: "Air quality" }]} /></div>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Air quality, live, and what you can do indoors</h1>
          <p className="text-lg text-sky-50/90">Check the air in your city right now, explore how long-term exposure affects lung cancer risk, and design cleaner buildings and homes.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#indoor" className="inline-block rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-emerald-950 hover:bg-amber-300">Improve indoor air →</a>
            <a href="#outdoor-air" className="inline-block rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/25">Outdoor air solutions</a>
            <a href="#corporate-action" className="inline-block rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/25">How corporates can help</a>
            <a href="#sustainable-buildings" className="inline-block rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/25">Building sustainability</a>
            <a href="#lung-risk" className="inline-block rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/25">Lung cancer risk slider</a>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-extrabold tracking-tight">Right now in Indian cities</h2>
          <LiveBadge />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AQI_CITIES.map((c) => (
            <AqiTile key={c.name} name={c.name} lat={c.lat} lon={c.lon} href={c.cityId ? `/city/${c.cityId}` : `/state/${c.state}`} />
          ))}
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {SCALE.map(([c, range]) => (
            <div key={c} className="rounded-xl p-3 text-xs" style={{ background: META[c].color, color: META[c].text }}>
              <p className="font-bold">{c} <span className="font-medium opacity-80">{range}</span></p>
              <p className="mt-1 opacity-90">{META[c].advice}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-stone-500">
          Live data: hourly PM2.5 and PM10 from the Copernicus Atmosphere Monitoring Service (CAMS) model via Open-Meteo, converted to the Indian National AQI scale from 24-hour averages. It is a city-wide model estimate (roughly 45 km grid), not a station reading. For official readings see <ExtLink href="https://cpcb.nic.in/">CPCB</ExtLink>.
        </p>
      </section>

      <section id="indoor" className="scroll-mt-24">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-sky-700">Indoor air guide</p>
          <h2 className="text-3xl font-extrabold tracking-tight">Seven ways to breathe cleaner air at home</h2>
          <p className="mt-2 text-stone-600">The approach health agencies recommend comes down to three things: remove the sources, bring in cleaner air, and filter what&apos;s left.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {STEPS.map(({ icon: Icon, t, d }) => (
            <article key={t} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-800"><Icon size={22} /></span>
              <div><h3 className="font-bold text-stone-900">{t}</h3><p className="mt-1 text-sm leading-relaxed text-stone-600">{d}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="lung-risk" className="scroll-mt-24">
        <PollutionLungRisk />
      </section>

      <section id="sustainable-buildings" className="scroll-mt-24">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-emerald-700">Building sustainability &amp; clean air</p>
          <h2 className="text-3xl font-extrabold tracking-tight">How sustainable buildings help people breathe better</h2>
          <p className="mt-2 text-stone-600">
            Cleaner cities start at the plot boundary: how apartments, schools, and offices are sited, ventilated, painted, and surrounded by living canopy determines how much PM2.5 and chemical pollution reaches lungs indoors.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SUSTAINABLE_BUILDING.map(({ icon: Icon, t, d }) => (
            <article key={t} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-800"><Icon size={20} /></span>
              <h3 className="mt-3 font-bold text-stone-900">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="outdoor-air" className="scroll-mt-24">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-sky-700">Outdoor air action</p>
          <h2 className="text-3xl font-extrabold tracking-tight">How outdoor air quality can be improved</h2>
          <p className="mt-2 text-stone-600">
            Indoor filters protect a room, but cleaning city air requires cutting dust, combustion, and tailpipe emissions across the whole airshed while growing living urban canopy.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {OUTDOOR_SOLUTIONS.map(({ icon: Icon, t, d }) => (
            <article key={t} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-800"><Icon size={20} /></span>
              <h3 className="mt-3 font-bold text-stone-900">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="corporate-action" className="scroll-mt-24 rounded-3xl bg-emerald-950 p-6 text-emerald-50 sm:p-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Corporate &amp; CSR participation</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">How corporates &amp; employers can take part</h2>
          <p className="mt-2 text-emerald-100/90">
            Companies shape urban air through their offices, fleets, construction vendors, and CSR budgets. Here are six practical ways Indian employers can cut emissions and fund living ward infrastructure.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CORPORATE_ACTIONS.map(({ icon: Icon, t, d }) => (
            <article key={t} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400 text-emerald-950"><Icon size={20} /></span>
              <h3 className="mt-3 font-bold text-white">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-emerald-100/85">{d}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5 text-sm">
          <Link href="/events" className="rounded-xl bg-amber-400 px-4 py-2.5 font-bold text-emerald-950 hover:bg-amber-300">Join a plantation drive →</Link>
          <Link href="/for-government" className="rounded-xl bg-white/15 px-4 py-2.5 font-semibold text-white ring-1 ring-white/25 hover:bg-white/25">See municipal pilot</Link>
          <Link href="/have-your-say" className="rounded-xl bg-white/15 px-4 py-2.5 font-semibold text-white ring-1 ring-white/25 hover:bg-white/25">Register CSR / NGO interest</Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold tracking-tight">Watch: cleaner indoor air</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">{AIR_VIDEOS.map((v) => <VideoCard key={v.id} v={v} />)}</div>
      </section>

      <section className="grid gap-6 rounded-3xl bg-[#eef4ea] p-6 sm:p-8 lg:grid-cols-[auto_1fr]">
        <Leaf size={36} className="text-emerald-700" />
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Do houseplants clean the air?</h2>
          <p className="mt-2 text-stone-700">
            Not in any way you&apos;d measure. The idea comes from a 1989 NASA experiment in small sealed chambers. A 2019 review by Drexel University engineers (Cummings &amp; Waring) re-analysed 196 results from 12 studies and found you would need roughly 10 to 1,000 plants per square metre of floor to match the cleaning that ordinary ventilation already provides.
          </p>
          <p className="mt-2 text-stone-700">
            Plants are still worth having: they make rooms calmer and greener, and people feel better around them. Just don&apos;t rely on them instead of ventilation or a HEPA purifier.
          </p>
          <Link href="/plants" className="mt-3 inline-block font-semibold text-emerald-800 hover:underline">See what plants really do well →</Link>
        </div>
      </section>
    </div>
  );
}
