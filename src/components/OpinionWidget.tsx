"use client";
import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { readOpinion, writeOpinion, type StoredOpinion } from "@/lib/opinionStore";
import { cx } from "@/lib/util";

export interface OpinionOption {
  key: string;
  label: string;
  color: string; // tailwind bg class
  base: number; // sample count
}

export default function OpinionWidget({
  topic, question, options, allowComments = true, compact = false,
}: {
  topic: string;
  question: string;
  options: OpinionOption[];
  allowComments?: boolean;
  compact?: boolean;
}) {
  const [state, setState] = useState<StoredOpinion>({ comments: [] });
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => setState(readOpinion(topic)), [topic]);

  const counts = options.map((o) => o.base + (state.choice === o.key ? 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0) || 1;

  const choose = (key: string) => {
    const next = { ...state, choice: state.choice === key ? undefined : key };
    setState(next);
    writeOpinion(topic, next);
  };
  const addComment = () => {
    if (!draft.trim()) return;
    const next = { ...state, comments: [...state.comments, { text: draft.trim().slice(0, 600), at: new Date().toISOString() }] };
    setState(next);
    writeOpinion(topic, next);
    setDraft("");
  };

  return (
    <div className={cx("rounded-xl bg-stone-50 ring-1 ring-stone-200", compact ? "p-3" : "p-4")}>
      <p className="text-sm font-semibold text-stone-800">{question}</p>
      <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-stone-200" aria-hidden>
        {options.map((o, i) => (
          <div key={o.key} className={o.color} style={{ width: `${(counts[i] / total) * 100}%` }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button
            key={o.key}
            onClick={() => choose(o.key)}
            aria-pressed={state.choice === o.key}
            className={cx(
              "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition",
              state.choice === o.key ? "bg-stone-900 text-white ring-stone-900" : "bg-white text-stone-700 ring-stone-300 hover:ring-stone-500"
            )}
          >
            <span className={cx("h-2 w-2 rounded-full", o.color)} />
            {o.label}
            <span className={state.choice === o.key ? "text-stone-300" : "text-stone-400"}>
              {counts[i]} · {Math.round((counts[i] / total) * 100)}%
            </span>
          </button>
        ))}
      </div>
      {allowComments && (
        <div className="mt-3">
          <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:underline">
            <MessageSquare size={14} /> {open ? "Hide comments" : `Add a comment${state.comments.length ? ` (${state.comments.length})` : ""}`}
          </button>
          {open && (
            <div className="mt-2 space-y-2">
              {state.comments.map((c) => (
                <p key={c.at} className="rounded-lg bg-white p-2 text-xs text-stone-700 ring-1 ring-stone-200">
                  {c.text}
                  <span className="ml-2 text-stone-400">· you, {new Date(c.at).toLocaleDateString("en-IN")}</span>
                </p>
              ))}
              <div className="flex gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addComment()}
                  placeholder="Your view, in a sentence or two"
                  className="min-w-0 flex-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                />
                <button onClick={addComment} className="rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900">
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      )}
      <p className="mt-2 text-[11px] text-stone-400">Prototype: counts include sample votes; your vote is saved only in this browser.</p>
    </div>
  );
}
