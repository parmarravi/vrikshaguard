// Illustrated SVG scenes used as banner and card artwork (no stock photos needed).

export type SceneKind = "canopy" | "city" | "monsoon" | "forest" | "hall" | "notice" | "voice";

const PAL: Record<SceneKind, { sky: [string, string]; far: string; mid: string; near: string; trunk: string; sun: string }> = {
  canopy: { sky: ["#fde7b0", "#f6b96b"], far: "#c98a4b", mid: "#4f7d3a", near: "#24502b", trunk: "#5b3a24", sun: "#fff3d1" },
  city: { sky: ["#cfe8f3", "#8cc3dc"], far: "#7aa3b8", mid: "#3f8a4f", near: "#1f5c34", trunk: "#4a3222", sun: "#ffffff" },
  monsoon: { sky: ["#9fb7c4", "#5d7d8f"], far: "#58737f", mid: "#2f6b45", near: "#164a2c", trunk: "#3b2a1d", sun: "#dfe9ee" },
  forest: { sky: ["#d9f0d2", "#9fd49a"], far: "#6bb07a", mid: "#2e7d4a", near: "#145230", trunk: "#3d2a1a", sun: "#fbfff2" },
  hall: { sky: ["#f2e6d6", "#e0c9a8"], far: "#b89a74", mid: "#7a8f4e", near: "#3d5a2c", trunk: "#5a3d26", sun: "#fff8ec" },
  notice: { sky: ["#fbe3d4", "#f1a98a"], far: "#c47a5a", mid: "#507a3c", near: "#2a4a26", trunk: "#5b3522", sun: "#fff2e8" },
  voice: { sky: ["#dcd9f5", "#a9a3e0"], far: "#7d76bf", mid: "#3b7b56", near: "#1d4d35", trunk: "#3f2c22", sun: "#f6f4ff" },
};

function Tree({ x, base, s, fill, trunk, light }: { x: number; base: number; s: number; fill: string; trunk: string; light: string }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <rect x={-4} y={-60} width={8} height={60} rx={2} fill={trunk} />
      <ellipse cx={0} cy={-78} rx={44} ry={34} fill={fill} />
      <ellipse cx={-26} cy={-62} rx={26} ry={20} fill={fill} />
      <ellipse cx={26} cy={-64} rx={28} ry={21} fill={fill} />
      <ellipse cx={-10} cy={-92} rx={22} ry={14} fill={light} opacity={0.35} />
    </g>
  );
}

export default function Scene({ kind, className }: { kind: SceneKind; className?: string }) {
  const id = kind;
  const p = PAL[kind];
  const trees = [
    [90, 1.0], [210, 1.35], [330, 0.9], [470, 1.5], [610, 1.1], [740, 1.4], [860, 0.95], [980, 1.25], [1100, 1.05],
  ] as const;
  return (
    <svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <radialGradient id={`sun${id}`}>
          <stop offset="0" stopColor={p.sun} stopOpacity="1" />
          <stop offset="1" stopColor={p.sun} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="480" fill={`url(#sky${id})`} />
      {kind !== "monsoon" && <circle cx="930" cy="130" r="150" fill={`url(#sun${id})`} />}
      {kind !== "monsoon" && <circle cx="930" cy="130" r="46" fill={p.sun} opacity="0.9" />}
      {/* far hills / skyline */}
      {kind === "city" || kind === "notice" ? (
        <g fill={p.far} opacity="0.75">
          {[[40, 170], [120, 230], [180, 150], [260, 260], [340, 200], [420, 280], [520, 190], [600, 240], [700, 170], [780, 300], [880, 210], [960, 250], [1050, 180], [1130, 230]].map(([x, h]) => (
            <rect key={x} x={x} y={400 - h} width={70} height={h} rx={3} />
          ))}
        </g>
      ) : kind === "hall" || kind === "voice" ? (
        <g fill={p.far} opacity="0.8">
          <polygon points="360,170 600,90 840,170" />
          <rect x="380" y="170" width="440" height="20" />
          {[400, 470, 540, 610, 680, 750].map((x) => <rect key={x} x={x} y="190" width="26" height="190" />)}
          <rect x="370" y="380" width="460" height="22" />
        </g>
      ) : (
        <path d="M0 300 C 160 220 300 250 420 230 S 700 170 860 220 S 1100 200 1200 240 V480 H0Z" fill={p.far} opacity="0.7" />
      )}
      <path d="M0 360 C 200 320 380 350 560 330 S 900 300 1200 340 V480 H0Z" fill={p.mid} />
      {trees.map(([x, s], i) => (
        <Tree key={x} x={x} base={kind === "forest" ? 400 - (i % 3) * 8 : 405} s={kind === "forest" ? s * 1.15 : s} fill={i % 2 ? p.near : p.mid} trunk={p.trunk} light={p.sun} />
      ))}
      {kind === "forest" && [150, 400, 650, 900, 1150].map((x) => (
        <Tree key={`b${x}`} x={x} base={420} s={0.8} fill={p.near} trunk={p.trunk} light={p.sun} />
      ))}
      <path d="M0 420 C 240 400 520 430 760 410 S 1080 420 1200 405 V480 H0Z" fill={p.near} />
      {kind === "monsoon" && (
        <g stroke="#e6f0f5" strokeWidth="2" opacity="0.45">
          {Array.from({ length: 60 }, (_, i) => {
            const x = (i * 97) % 1200, y = (i * 53) % 360;
            return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 34} />;
          })}
        </g>
      )}
    </svg>
  );
}
