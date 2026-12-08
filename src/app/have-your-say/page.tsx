import OpinionWidget from "@/components/OpinionWidget";
import FeedbackForm from "@/components/FeedbackForm";

export const metadata = { title: "Have your say" };

const QUESTIONS: { topic: string; q: string; base: [number, number, number] }[] = [
  { topic: "portal:should-adopt", q: "Should your municipal corporation adopt a public ward-level tree register like this?", base: [412, 38, 61] },
  { topic: "portal:objection-window", q: "Is a 7-day objection window enough for tree-felling notices?", base: [27, 388, 74] },
  { topic: "portal:hearings", q: "Should Tree Authority hearings be held in the evening or online so working people can attend?", base: [366, 22, 41] },
  { topic: "portal:transplant", q: "Should contractors lose their security deposit if transplanted trees die within 3 years?", base: [341, 47, 88] },
];

export default function HaveYourSay() {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight">Have your say</h1>
        <p className="mt-1 text-stone-600">
          This portal is being proposed to municipal authorities. Your views on it, and on how tree decisions should be made, go into that proposal.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {QUESTIONS.map(({ topic, q, base }) => (
          <OpinionWidget key={topic} topic={topic} question={q} options={[
            { key: "yes", label: "Yes", color: "bg-emerald-500", base: base[0] },
            { key: "no", label: "No", color: "bg-red-500", base: base[1] },
            { key: "unsure", label: "Not sure", color: "bg-stone-400", base: base[2] },
          ]} />
        ))}
      </div>
      <FeedbackForm />
    </div>
  );
}
