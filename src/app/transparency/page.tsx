import { CITIES } from "@/data/cities";
import { ExtLink, RealBadge, SampleBadge } from "@/components/ui";

export const metadata = { title: "Transparency: what's real" };

const ROWS: { what: string; status: "real" | "sample" | "review"; source: React.ReactNode; next: string }[] = [
  { what: "State & UT boundaries (36)", status: "real", source: <ExtLink href="https://github.com/datameet/maps">DataMeet India maps, MIT licence</ExtLink>, next: "Swap for Survey of India / Bhuvan official layer for a government deployment" },
  { what: "Ward boundaries: Mumbai, Pune, Delhi, Bengaluru", status: "real", source: <ExtLink href="https://github.com/datameet/Municipal_Spatial_Data">DataMeet Municipal Spatial Data, CC BY 4.0</ExtLink>, next: "Get current ward maps from each corporation (Delhi and Bengaluru maps are outdated)" },
  { what: "Zone grouping of wards", status: "review", source: "Mumbai: BMC's 7 zones. Pune: ward offices, assigned by map position. Delhi: legacy corporations. Bengaluru: pending", next: "Confirm with each corporation" },
  { what: "State tree laws & official portals", status: "review", source: "VrikshaGuard SOW §5, with editorial flags", next: "Legal review by an environmental lawyer; link each act to India Code" },
  { what: "Felling & transplant notices", status: "sample", source: "Generated per ward", next: "Daily crawler of BMC, PMC, Delhi DPTA and Bengaluru portals + OCR + structured extraction, with a link to every original PDF" },
  { what: "Public opinion votes & comments", status: "sample", source: "Sample counts + your browser only", next: "Database + phone-OTP so one person has one vote per notice; moderation queue" },
  { what: "Removal requests, transplant ledger, complaints", status: "sample", source: "Generated per ward", next: "Entered by the Tree Authority once adopted, or by citizens with photo evidence" },
  { what: "Air quality (AQI)", status: "real", source: <span>Live: CAMS model PM2.5/PM10 via <ExtLink href="https://open-meteo.com/en/docs/air-quality-api">Open-Meteo</ExtLink>, converted to Indian AQI from 24-h averages</span>, next: "Add official CPCB station readings (data.gov.in API key, server-side) and ward-level low-cost sensors; commercial Open-Meteo licence for a government deployment" },
  { what: "Canopy cover & 10-year trend", status: "real", source: <span><ExtLink href="https://esa-worldcover.org/">ESA WorldCover 10m</ExtLink> (2021 tree cover &amp; mangroves), <ExtLink href="https://earth-search.aws.element84.com/v1">Sentinel-2 L2A COGs</ExtLink>, and 10-year (2016–2025) <ExtLink href="https://planetarycomputer.microsoft.com/dataset/landsat-c2-l2">NASA/USGS Landsat 8 &amp; 9 C2 L2</ExtLink> series</span>, next: "Re-run annually via scripts/compute_canopy.py and scripts/compute_canopy_history.py" },
  { what: "Forest careers & office vacancies", status: "sample", source: "Official recruitment portals are real links; active vacancy cards & expert-seat flags are sample", next: "Automated feed from UPSC, state PSCs, state Forest Dept portals, and municipal eProcure" },
  { what: "NGO drives", status: "sample", source: "Fictional organisation names", next: "NGO self-registration with NGO Darpan ID verification" },
];

export default function Transparency() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Transparency: what&apos;s real and what isn&apos;t</h1>
        <p className="mt-1 max-w-3xl text-stone-600">
          This portal asks government to be transparent, so it has to be transparent first. Everything on the site is labelled. Here is the full list.
        </p>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-stone-200">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr><th className="p-3">Data</th><th className="p-3">Status</th><th className="p-3">Source today</th><th className="p-3">To make it real</th></tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.what} className="border-t border-stone-100 align-top">
                <td className="p-3 font-medium">{r.what}</td>
                <td className="p-3">{r.status === "real" ? <RealBadge /> : r.status === "sample" ? <SampleBadge /> : <span className="inline-flex rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-orange-800 ring-1 ring-orange-300">Needs review</span>}</td>
                <td className="p-3 text-stone-600">{r.source}</td>
                <td className="p-3 text-stone-600">{r.next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <h2 className="text-lg font-bold">Boundary notes by city</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {CITIES.map((c) => (
            <div key={c.id} className="rounded-2xl bg-white p-4 text-sm ring-1 ring-stone-200">
              <p className="font-semibold">{c.name}</p>
              <p className="text-stone-600">{c.boundary.vintage}</p>
              {c.boundary.caveat && <p className="mt-1 text-orange-800">{c.boundary.caveat}</p>}
              <ExtLink href={c.boundary.url} className="mt-1 text-xs">Source</ExtLink>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-white p-5 text-sm text-stone-600 ring-1 ring-stone-200">
        <p className="font-semibold text-stone-800">Our rules for publishing</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Every notice links to the official original. If we cannot link it, we do not publish it.</li>
          <li>Officials are listed by designation and official contact only. No personal profiles.</li>
          <li>Illegal-cutting reports are moderated before they appear, and exact locations are not shown publicly.</li>
          <li>Opinion counts show how many verified residents voted. They are a signal to the authority, not a referendum.</li>
          <li>Data is published openly (GeoJSON / CSV) for researchers, journalists and the authorities themselves.</li>
        </ul>
      </div>
    </div>
  );
}
