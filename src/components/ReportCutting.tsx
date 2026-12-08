"use client";
import { useState } from "react";
import { Copy, MapPin, Siren, X } from "lucide-react";

export default function ReportCutting({ wardName, cityName, helpline }: { wardName: string; cityName: string; helpline?: string }) {
  const [open, setOpen] = useState(false);
  const [loc, setLoc] = useState<string>("");
  const [landmark, setLandmark] = useState("");
  const [activity, setActivity] = useState("Active felling with chainsaw");
  const [notice, setNotice] = useState("No notice visible on the tree");
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState("");

  const locate = () => {
    setErr("");
    if (!navigator.geolocation) return setErr("Location is not available in this browser.");
    navigator.geolocation.getCurrentPosition(
      (p) => setLoc(`${p.coords.latitude.toFixed(5)}, ${p.coords.longitude.toFixed(5)} (±${Math.round(p.coords.accuracy)} m)`),
      () => setErr("Couldn't get your location. Type the landmark instead."),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const report = `Illegal tree cutting report
Ward: ${wardName}, ${cityName}
Time: ${new Date().toLocaleString("en-IN")}
Location: ${loc || "(not captured)"}
Landmark: ${landmark || "(not given)"}
Activity: ${activity}
Notice on site: ${notice}
Map: ${loc ? `https://www.openstreetmap.org/?mlat=${loc.split(",")[0]}&mlon=${loc.split(",")[1]?.trim().split(" ")[0]}#map=19/` : "-"}`;

  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white shadow hover:bg-red-700">
        <Siren size={16} /> Report illegal cutting
      </button>
      {open && (
        <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-bold text-red-700">Report illegal cutting · {wardName}</h3>
              <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1 hover:bg-stone-100"><X size={18} /></button>
            </div>
            {helpline && <p className="mt-1 text-sm text-stone-600">If cutting is happening now, call <strong>{helpline}</strong> first.</p>}
            <div className="mt-4 space-y-3 text-sm">
              <button onClick={locate} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium ring-1 ring-stone-300">
                <MapPin size={15} /> {loc ? `Location: ${loc}` : "Use my current location"}
              </button>
              {err && <p className="text-xs text-red-600">{err}</p>}
              <input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Road / society / landmark" className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              <select value={activity} onChange={(e) => setActivity(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2">
                {["Active felling with chainsaw", "Night-time cutting", "Excessive topping / hacking", "Poisoning / root burning", "Concreting around the trunk"].map((x) => <option key={x}>{x}</option>)}
              </select>
              <select value={notice} onChange={(e) => setNotice(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2">
                {["No notice visible on the tree", "Notice present but expired", "Notice present, work seems to exceed it"].map((x) => <option key={x}>{x}</option>)}
              </select>
              <pre className="whitespace-pre-wrap rounded-lg bg-stone-50 p-3 font-mono text-xs ring-1 ring-stone-200">{report}</pre>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => { navigator.clipboard?.writeText(report); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2 font-semibold text-white">
                  <Copy size={15} /> {copied ? "Copied" : "Copy report"}
                </button>
                <a href={`https://wa.me/?text=${encodeURIComponent(report)}`} target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-600 px-3 py-2 font-semibold text-white">
                  Share on WhatsApp
                </a>
              </div>
              <p className="text-xs text-stone-500">Prototype: nothing is sent automatically. Take photos from the camera, not the gallery, so their time and location are kept. Reports are not shown publicly with exact locations until moderated.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
