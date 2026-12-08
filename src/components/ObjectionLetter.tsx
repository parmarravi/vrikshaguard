"use client";
import { useMemo, useState } from "react";
import { Copy, FileText, Mail, X } from "lucide-react";

const GROUNDS = [
  "The notice does not give GPS coordinates, girth and age for each tree.",
  "The survival record of earlier transplants by this applicant/contractor has not been disclosed.",
  "The notice was not displayed at the site as required.",
  "Alternatives that would save the trees (re-alignment, design change) have not been considered.",
  "Heritage-size or ecologically significant trees are included.",
  "The Tree Authority does not have its required independent expert members.",
  "The objection period is too short for meaningful public participation.",
];

export default function ObjectionLetter({
  noticeId, project, wardName, cityName, authority, deadline,
}: {
  noticeId: string; project: string; wardName: string; cityName: string; authority: string; deadline: string;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [picked, setPicked] = useState<number[]>([0, 1]);
  const [extra, setExtra] = useState("");
  const [copied, setCopied] = useState(false);

  const letter = useMemo(() => {
    const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const grounds = picked.map((i, n) => `${n + 1}. ${GROUNDS[i]}`).join("\n");
    return `To,
The ${authority},
${cityName}

Date: ${today}

Subject: Objection to tree-felling / transplantation proposal, Notice ${noticeId} (${wardName})

Sir/Madam,

I, ${name || "[your name]"}, residing at ${address || "[your address]"}, submit this objection within the statutory period (last date: ${deadline}) to the proposal "${project}".

My grounds are:
${grounds || "1. [state your grounds]"}${extra ? `\n${picked.length + 1}. ${extra}` : ""}

I request that the proposal be put on hold until the above are addressed, that a tree-by-tree survey be made public, and that I be given an opportunity to be heard at the public hearing.

Please acknowledge receipt of this objection.

Yours faithfully,
${name || "[your name]"}`;
  }, [name, address, picked, extra, noticeId, project, wardName, cityName, authority, deadline]);

  const subject = encodeURIComponent(`Objection to Notice ${noticeId}`);

  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900">
        <FileText size={14} /> Draft an objection
      </button>
      {open && (
        <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold">Objection letter · {noticeId}</h3>
                <p className="text-sm text-stone-500">Fill in your details and pick your grounds. Then send it to the Tree Authority yourself and keep a copy.</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1 hover:bg-stone-100"><X size={18} /></button>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm" />
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Your address" className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm" />
                <fieldset className="space-y-2">
                  <legend className="text-xs font-semibold uppercase tracking-wide text-stone-500">Grounds</legend>
                  {GROUNDS.map((g, i) => (
                    <label key={i} className="flex gap-2 text-sm text-stone-700">
                      <input type="checkbox" className="mt-1 accent-emerald-700" checked={picked.includes(i)}
                        onChange={() => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i].sort()))} />
                      {g}
                    </label>
                  ))}
                </fieldset>
                <textarea value={extra} onChange={(e) => setExtra(e.target.value)} rows={2} placeholder="Anything specific you saw at the site (optional)" className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <pre className="h-full max-h-[420px] overflow-auto whitespace-pre-wrap rounded-xl bg-stone-50 p-3 font-mono text-xs leading-relaxed ring-1 ring-stone-200">{letter}</pre>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={() => { navigator.clipboard?.writeText(letter); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2 text-sm font-semibold text-white"
              >
                <Copy size={15} /> {copied ? "Copied" : "Copy letter"}
              </button>
              <a href={`mailto:?subject=${subject}&body=${encodeURIComponent(letter)}`} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-stone-800 ring-1 ring-stone-300">
                <Mail size={15} /> Open in email
              </a>
              <p className="text-xs text-stone-500">Address it to the Tree Authority email given on the official notice. This prototype does not send anything.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
