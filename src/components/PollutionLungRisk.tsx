"use client";
import { useMemo, useState } from "react";
import { Activity, Info, ShieldCheck } from "lucide-react";
import { ExtLink } from "./ui";
import { cx } from "@/lib/util";

type CohortKey = "never" | "overall" | "former";

const COHORTS: Record<CohortKey, { label: string; rrPer10: number; note: string }> = {
  never: { label: "Never-smoker", rrPer10: 1.18, note: "Hamra et al. (2014) never-smoker meta-RR: 1.18 per +10 µg/m³" },
  overall: { label: "General population", rrPer10: 1.09, note: "Hamra et al. (2014) overall IARC meta-RR: 1.09 per +10 µg/m³" },
  former: { label: "Former smoker", rrPer10: 1.44, note: "Hamra et al. (2014) former-smoker meta-RR: 1.44 per +10 µg/m³" },
};

const PRESETS = [
  { label: "WHO guideline (5)", pm25: 5 },
  { label: "Bengaluru (~30)", pm25: 30 },
  { label: "India NAAQS (40)", pm25: 40 },
  { label: "Mumbai (~45)", pm25: 45 },
  { label: "Delhi (~100)", pm25: 100 },
];

const WHO_BASELINE = 5;

/**
 * Computes population-level relative risk vs WHO 5 µg/m³ baseline using:
 *  - Supra-linear attenuation at high PM2.5 (consistent with GBD Integrated Exposure-Response)
 *  - Hamra et al. (2014) per-10 µg/m³ cohort RR
 *  - Duration ramp normalized to a 20-year chronic follow-up (with early promotion emerging >= 3 yrs per Hill/Swanton 2023)
 */
function calcRelativeRisk(pm25: number, years: number, rrPer10: number): number {
  const excess = Math.max(0, pm25 - WHO_BASELINE);
  if (excess === 0 || years <= 0) return 1;
  const eff10 = (45 * Math.log(1 + excess / 45)) / 10;
  const chronicRR = Math.pow(rrPer10, eff10);
  const norm20 = 1 - Math.exp(-20 / 8);
  const durFactor = Math.min(1.15, (1 - Math.exp(-years / 8)) / norm20);
  return 1 + (chronicRR - 1) * durFactor;
}

export default function PollutionLungRisk() {
  const [years, setYears] = useState(15);
  const [pm25, setPm25] = useState(45);
  const [cohort, setCohort] = useState<CohortKey>("never");

  const { rr, pctIncrease, rrMitigated, pctMitigated, mitigatedPm, points, mitPoints } = useMemo(() => {
    const rrPer10 = COHORTS[cohort].rrPer10;
    const rrVal = calcRelativeRisk(pm25, years, rrPer10);
    const mitPm = Math.max(WHO_BASELINE, Math.round(pm25 * 0.6));
    const rrMit = calcRelativeRisk(mitPm, years, rrPer10);

    const pts = Array.from({ length: 41 }, (_, y) => ({
      y,
      rr: calcRelativeRisk(pm25, y, rrPer10),
    }));
    const mPts = Array.from({ length: 41 }, (_, y) => ({
      y,
      rr: calcRelativeRisk(mitPm, y, rrPer10),
    }));

    return {
      rr: rrVal,
      pctIncrease: Math.round((rrVal - 1) * 100),
      rrMitigated: rrMit,
      pctMitigated: Math.round((rrMit - 1) * 100),
      mitigatedPm: mitPm,
      points: pts,
      mitPoints: mPts,
    };
  }, [pm25, years, cohort]);

  const maxChartRR = Math.max(2.0, Math.ceil(points[40].rr * 10) / 10);
  const xPos = (y: number) => 36 + (y / 40) * 340;
  const yPos = (r: number) => 150 - ((r - 1) / (maxChartRR - 1)) * 125;
  const pathOf = (arr: { y: number; rr: number }[]) =>
    arr.map((p, i) => `${i === 0 ? "M" : "L"}${xPos(p.y).toFixed(1)},${yPos(p.rr).toFixed(1)}`).join(" ");

  const stage =
    pm25 <= WHO_BASELINE
      ? {
          title: "Within WHO 2021 guideline (≤ 5 µg/m³)",
          desc: "Minimal ambient PM2.5-attributable lung cancer promotion above baseline population risk.",
          tone: "bg-emerald-50 text-emerald-900 ring-emerald-200",
        }
      : years < 3
        ? {
            title: "Years 1–2: Acute airway irritation & macrophage recruitment",
            desc: "Fine particles (<2.5 µm) penetrate deep alveoli, triggering oxidative stress and macrophage inflammatory signalling before chronic tumour promotion accumulates.",
            tone: "bg-amber-50 text-amber-900 ring-amber-200",
          }
        : years < 10
          ? {
              title: "Years 3–9: Inflammatory tumour-promotion window",
              desc: "Hill & Swanton et al. (Nature, 2023) showed that as little as 3 years of elevated PM2.5 drives macrophage IL-1β release, awakening pre-existing dormant EGFR/KRAS mutations even in never-smokers.",
              tone: "bg-orange-50 text-orange-950 ring-orange-200",
            }
          : {
              title: "Years 10+: Chronic cumulative cohort risk",
              desc: "Multi-decade prospective studies (Hamra et al. 2014; Turner et al. 2011) show sustained elevation in lung cancer incidence and mortality—making cleaner indoor air and urban canopy critical.",
              tone: "bg-red-50 text-red-950 ring-red-200",
            };

  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-rose-700">Interactive medical risk model</p>
            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-stone-900">
              How long-term PM2.5 exposure raises lung cancer risk
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Adjust exposure duration and annual PM2.5 concentration to see how cumulative exposure promotes lung cancer risk relative to the WHO 5 µg/m³ guideline.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-baseline justify-between text-sm">
                <label htmlFor="exposure-years" className="font-semibold text-stone-800">Exposure duration</label>
                <span className="font-mono text-lg font-extrabold text-stone-900">{years} year{years === 1 ? "" : "s"}</span>
              </div>
              <input
                id="exposure-years"
                type="range"
                min={1}
                max={40}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="mt-2 w-full accent-rose-600"
              />
              <div className="flex justify-between text-[11px] text-stone-400">
                <span>1 yr</span><span>3 yrs (EGFR window)</span><span>15 yrs</span><span>30 yrs</span><span>40 yrs</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between text-sm">
                <label htmlFor="exposure-pm25" className="font-semibold text-stone-800">Annual avg. PM2.5 concentration</label>
                <span className="font-mono text-lg font-extrabold text-stone-900">{pm25} µg/m³</span>
              </div>
              <input
                id="exposure-pm25"
                type="range"
                min={5}
                max={150}
                value={pm25}
                onChange={(e) => setPm25(Number(e.target.value))}
                className="mt-2 w-full accent-rose-600"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPm25(p.pm25)}
                    className={cx(
                      "rounded-full px-2.5 py-1 text-xs font-medium ring-1 transition",
                      pm25 === p.pm25 ? "bg-stone-900 text-white ring-stone-900" : "bg-stone-50 text-stone-700 ring-stone-300 hover:bg-stone-100"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Baseline group (Hamra et al. 2014)</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {(Object.keys(COHORTS) as CohortKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCohort(k)}
                    className={cx(
                      "rounded-lg px-3 py-1.5 text-xs font-semibold ring-1 transition",
                      cohort === k ? "bg-emerald-800 text-white ring-emerald-800" : "bg-white text-stone-700 ring-stone-300 hover:bg-stone-50"
                    )}
                  >
                    {COHORTS[k].label}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-[11px] text-stone-500">{COHORTS[cohort].note}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-800">
                <Activity size={14} /> Relative risk ({years}y)
              </p>
              <p className="mt-1 text-3xl font-extrabold tabular-nums text-rose-950">{rr.toFixed(2)}×</p>
              <p className="text-xs text-rose-800">
                {pctIncrease === 0 ? "At WHO 5 µg/m³ baseline" : `+${pctIncrease}% above WHO 5 µg/m³ baseline`}
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                <ShieldCheck size={14} /> With 40% cleaner indoor air
              </p>
              <p className="mt-1 text-3xl font-extrabold tabular-nums text-emerald-950">{rrMitigated.toFixed(2)}×</p>
              <p className="text-xs text-emerald-800">
                At {mitigatedPm} µg/m³ ({pctMitigated === 0 ? "baseline" : `+${pctMitigated}%`}) via HEPA + ventilation + tree buffer
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span>Risk trajectory over 40 years</span>
              <span className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-600" /> {pm25} µg/m³</span>
                <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-600" /> {mitigatedPm} µg/m³</span>
              </span>
            </div>
            <svg viewBox="0 0 390 175" className="mt-2 w-full" role="img" aria-label="Chart of lung cancer relative risk over years of PM2.5 exposure">
              <line x1="36" y1="150" x2="376" y2="150" stroke="#d6d3d1" strokeWidth="1" />
              <line x1="36" y1="25" x2="36" y2="150" stroke="#d6d3d1" strokeWidth="1" />
              <text x="32" y="153" textAnchor="end" fontSize="9" fill="#78716c">1.0×</text>
              <text x="32" y="29" textAnchor="end" fontSize="9" fill="#78716c">{maxChartRR.toFixed(1)}×</text>
              <text x="36" y="165" fontSize="9" fill="#78716c">0y</text>
              <text x="200" y="165" textAnchor="middle" fontSize="9" fill="#78716c">20y</text>
              <text x="376" y="165" textAnchor="end" fontSize="9" fill="#78716c">40y</text>
              <path d={pathOf(mitPoints)} fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
              <path d={pathOf(points)} fill="none" stroke="#e11d48" strokeWidth="2.5" />
              <line x1={xPos(years)} y1="25" x2={xPos(years)} y2="150" stroke="#44403c" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx={xPos(years)} cy={yPos(rr)} r="4.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          </div>

          <div className={cx("rounded-2xl p-4 text-xs ring-1", stage.tone)}>
            <p className="font-bold">{stage.title}</p>
            <p className="mt-1 leading-relaxed">{stage.desc}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-2 border-t border-stone-100 pt-4 text-xs text-stone-500">
        <Info size={15} className="mt-0.5 shrink-0 text-stone-400" />
        <p>
          <strong>Published medical basis:</strong> Outdoor PM2.5 is classified as a Group 1 human carcinogen (<ExtLink href="https://publications.iarc.who.int/">IARC Monograph 109</ExtLink>). Risk curve uses <ExtLink href="https://pubmed.ncbi.nlm.nih.gov/24911630/">Hamra et al. (2014, EHP)</ExtLink> cohort meta-RRs with supra-linear attenuation at high concentrations (GBD IER), <ExtLink href="https://pubmed.ncbi.nlm.nih.gov/21980033/">Turner et al. (2011, AJRCCM)</ExtLink> never-smoker mortality findings, and the ≥3-year EGFR inflammatory promotion window from <ExtLink href="https://pubmed.ncbi.nlm.nih.gov/37020004/">Hill / Swanton et al. (2023, Nature)</ExtLink>. Educational population-risk visualizer only — not a personal clinical diagnosis.
        </p>
      </div>
    </div>
  );
}
