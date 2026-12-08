import VideoCard from "@/components/VideoCard";
import { Crumbs } from "@/components/ui";
import { PLANTING_STEPS, VIDEOS } from "@/data/videos";

export const metadata = { title: "Learn to plant" };

const NATIVE = [
  { n: "Neem", s: "Azadirachta indica", w: "Hardy across most of India; tolerates drought and heat." },
  { n: "Jamun", s: "Syzygium cumini", w: "Fruit for birds and people; good for avenues and lake edges." },
  { n: "Bakul", s: "Mimusops elengi", w: "Evergreen, fragrant flowers, dense shade; suits streets." },
  { n: "Kadamb", s: "Neolamarckia cadamba", w: "Fast-growing; thrives in wetter regions and near water." },
  { n: "Arjun", s: "Terminalia arjuna", w: "Riverbank native; strong roots that hold soil." },
  { n: "Peepal", s: "Ficus religiosa", w: "Long-lived; supports birds, bats and insects. Needs space." },
];

export default function LearnPage() {
  const plant = VIDEOS.filter((v) => v.topic === "Planting a sapling");
  const miya = VIDEOS.filter((v) => v.topic === "Miyawaki tiny forests");
  return (
    <div className="space-y-14">
      <div className="space-y-3">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Learn to plant" }]} />
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Learn to plant</h1>
        <p className="max-w-3xl text-stone-600">How to plant a single sapling so it survives, and how to grow a dense native forest the Miyawaki way. Videos play from YouTube in privacy-enhanced mode.</p>
      </div>

      <section>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">Planting a sapling, step by step</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLANTING_STEPS.map((s, i) => (
            <li key={s.t} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-stone-200">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-800 text-sm font-bold text-white">{i + 1}</span>
              <div><p className="font-bold">{s.t}</p><p className="mt-1 text-sm text-stone-600">{s.d}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-6 grid gap-5 md:grid-cols-2">{plant.map((v) => <VideoCard key={v.id} v={v} />)}</div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">Tiny forests: the Miyawaki method</h2>
        <p className="mt-1 max-w-3xl text-stone-600">Dozens of native species planted densely on enriched soil grow into a self-sustaining, multi-layered forest in a few years. It suits small urban plots, but only with native species.</p>
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{miya.map((v) => <VideoCard key={v.id} v={v} />)}</div>
      </section>

      <section className="rounded-3xl bg-[#eef4ea] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">Native trees that do well in Indian cities</h2>
        <p className="mt-1 text-sm text-stone-600">A starting list. Ask your city&apos;s garden department or a local botanist which species are native to your area.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NATIVE.map((t) => (
            <div key={t.n} className="rounded-2xl bg-white p-4 ring-1 ring-emerald-900/10">
              <p className="font-bold">{t.n} <span className="text-sm font-normal italic text-stone-500">{t.s}</span></p>
              <p className="mt-1 text-sm text-stone-600">{t.w}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
