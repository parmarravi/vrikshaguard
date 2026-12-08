"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const ROLES = ["Resident", "NGO / volunteer group", "Government official", "Journalist / researcher", "Lawyer", "Other"];

export default function FeedbackForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", city: "", role: ROLES[0], message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const all = JSON.parse(localStorage.getItem("vg:feedback") ?? "[]");
      all.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("vg:feedback", JSON.stringify(all));
    } catch { /* ignore */ }
    setSent(true);
  };

  if (sent)
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-5 text-emerald-900 ring-1 ring-emerald-200">
        <CheckCircle2 /> Thank you. In this prototype your feedback is saved in your browser; the live site will store it centrally.
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-2xl bg-white p-5 ring-1 ring-stone-200 md:grid-cols-3">
      <p className="font-semibold md:col-span-3">Suggest a feature, report a wrong law or portal, or register your NGO&apos;s interest</p>
      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City / ward" className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="rounded-lg border border-stone-300 px-3 py-2 text-sm">
        {ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>
      <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} placeholder="Your message" className="rounded-lg border border-stone-300 px-3 py-2 text-sm md:col-span-3" />
      <button className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 md:col-span-1">Send feedback</button>
    </form>
  );
}
