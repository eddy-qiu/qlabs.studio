import type { ServiceArt as Art } from "@/lib/site";

// Hand-drawn technical line illustrations, one per service.
// Thin strokes and dashed construction lines, tinted with currentColor.

const guide = { stroke: "currentColor", strokeOpacity: 0.18, strokeDasharray: "3 4" };
const line = { stroke: "currentColor", strokeOpacity: 0.55, fill: "none", strokeWidth: 1 };
const solid = { fill: "currentColor", fillOpacity: 0.9 };
const dim = { fill: "currentColor", fillOpacity: 0.12 };

function Guides() {
  return (
    <g {...guide}>
      <line x1="0" y1="40" x2="320" y2="40" />
      <line x1="0" y1="140" x2="320" y2="140" />
      <line x1="60" y1="0" x2="60" y2="180" />
      <line x1="260" y1="0" x2="260" y2="180" />
      <circle cx="160" cy="90" r="78" fill="none" />
    </g>
  );
}

function Dot({ x, y }: { x: number; y: number }) {
  return <rect x={x - 2.5} y={y - 2.5} width="5" height="5" fill="currentColor" />;
}

const arts: Record<Art, React.ReactNode> = {
  mobile: (
    <>
      <rect x="118" y="22" width="84" height="148" rx="14" {...line} />
      <rect x="148" y="30" width="24" height="6" rx="3" {...solid} />
      <rect x="128" y="48" width="64" height="30" {...dim} />
      <rect x="128" y="84" width="40" height="4" {...solid} />
      <rect x="128" y="94" width="64" height="3" {...dim} />
      <rect x="128" y="102" width="52" height="3" {...dim} />
      <rect x="128" y="116" width="30" height="30" {...line} />
      <rect x="162" y="116" width="30" height="30" {...line} />
      <path d="M128 156 h64" {...line} />
      <rect x="206" y="64" width="62" height="40" {...line} fill="#000" fillOpacity="0.6" />
      <rect x="214" y="72" width="22" height="4" {...solid} />
      <rect x="214" y="82" width="44" height="3" {...dim} />
      <rect x="214" y="90" width="34" height="3" {...dim} />
      <path d="M202 84 h4" {...line} strokeDasharray="2 2" />
      <Dot x={118} y={22} />
      <Dot x={202} y={170} />
    </>
  ),
  web: (
    <>
      <rect x="54" y="30" width="212" height="128" {...line} />
      <path d="M54 46 h212" {...line} />
      <circle cx="64" cy="38" r="2.5" {...solid} />
      <circle cx="73" cy="38" r="2.5" {...dim} />
      <circle cx="82" cy="38" r="2.5" {...dim} />
      <rect x="62" y="56" width="40" height="94" {...dim} />
      {[64, 76, 88, 100].map((y) => (
        <rect key={y} x="68" y={y} width="26" height="3" {...solid} fillOpacity={y === 64 ? 0.9 : 0.3} />
      ))}
      <rect x="112" y="56" width="66" height="34" {...line} />
      <rect x="186" y="56" width="72" height="34" {...line} />
      <rect x="120" y="64" width="24" height="8" {...solid} />
      <rect x="194" y="64" width="30" height="8" {...solid} fillOpacity="0.4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const h = [20, 32, 26, 42, 30, 48, 38, 52][i];
        return <rect key={i} x={118 + i * 17} y={146 - h} width="9" height={h} {...(i === 7 ? solid : dim)} />;
      })}
      <path d="M112 146 h146" {...line} />
      <Dot x={266} y={30} />
      <Dot x={54} y={158} />
    </>
  ),
  ai: (
    <>
      {[
        [90, 50],
        [90, 90],
        [90, 130],
        [230, 60],
        [230, 120],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path d={`M${x} ${y} L160 90`} {...line} strokeDasharray={x > 160 ? "0" : "3 3"} />
          <circle cx={x} cy={y} r="9" {...line} fill="#000" />
          <circle cx={x} cy={y} r="3" {...solid} fillOpacity={x > 160 ? 0.9 : 0.35} />
        </g>
      ))}
      <rect x="136" y="66" width="48" height="48" {...line} fill="#000" />
      <rect x="146" y="76" width="28" height="28" {...dim} />
      <path d="M152 90 l6 6 l10 -12" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {[146, 156, 166, 176].map((x) => (
        <g key={x}>
          <path d={`M${x} 60 v6`} {...line} />
          <path d={`M${x} 114 v6`} {...line} />
        </g>
      ))}
      <Dot x={136} y={66} />
      <Dot x={184} y={114} />
    </>
  ),
  site: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${i * 26} ${-i * 18})`} opacity={1 - (2 - i) * 0.3}>
          <path d="M70 150 L170 120 L250 150 L150 180 Z" {...line} fill="#000" />
        </g>
      ))}
      <g transform="translate(52 -36)">
        <path d="M70 150 L170 120 L250 150 L150 180 Z" {...line} fill="#000" strokeOpacity="0.9" />
        <path d="M110 150 L170 132 L196 141 L136 159 Z" {...solid} fillOpacity="0.85" />
        <path d="M150 162 L200 147 L214 152 L164 167 Z" {...dim} fillOpacity="0.35" />
        <path d="M100 160 L118 155" {...line} />
      </g>
      <path d="M70 150 v-50" {...guide} />
      <path d="M250 150 v-90" {...guide} />
      <Dot x={302} y={114} />
      <Dot x={70} y={150} />
    </>
  ),
  tools: (
    <>
      {[
        [56, 70, "src"],
        [138, 40, "fetch"],
        [138, 100, "parse"],
        [220, 70, "db"],
      ].map(([x, y, t]) => (
        <g key={String(t)}>
          <rect x={Number(x)} y={Number(y)} width="52" height="34" {...line} fill="#000" />
          <rect x={Number(x) + 8} y={Number(y) + 9} width="18" height="4" {...solid} fillOpacity={t === "db" ? 0.9 : 0.4} />
          <rect x={Number(x) + 8} y={Number(y) + 18} width="32" height="3" {...dim} />
        </g>
      ))}
      <path d="M108 87 H123 V57 H138 M123 87 V117 H138 M190 57 H205 V87 H220 M190 117 H205 V87" {...line} />
      <path d="M215 84 l5 3 l-5 3" {...line} />
      <circle cx="246" cy="140" r="14" {...line} />
      <path d="M246 132 v8 l5 4" {...line} />
      <path d="M246 104 v22" {...guide} />
      <Dot x={56} y={70} />
      <Dot x={272} y={104} />
    </>
  ),
  other: (
    <>
      <path d="M160 34 L220 66 L220 130 L160 162 L100 130 L100 66 Z" {...line} />
      <path d="M100 66 L160 98 L220 66 M160 98 V162" {...line} />
      <path d="M160 34 V98" {...guide} />
      <path d="M130 50 L190 82 M190 50 L130 82" {...guide} />
      <path d="M160 98 L220 130" {...guide} />
      <path d="M118 92 l22 12 v20 l-22 -12 Z" {...solid} fillOpacity="0.85" />
      <path d="M178 116 l24 -13 v10 l-24 13 Z" {...dim} fillOpacity="0.4" />
      <text x="232" y="62" fontSize="9" fontFamily="var(--font-space-mono)" fill="currentColor" fillOpacity="0.5">
        {"{ }"}
      </text>
      <text x="70" y="150" fontSize="9" fontFamily="var(--font-space-mono)" fill="currentColor" fillOpacity="0.5">
        {"</>"}
      </text>
      <Dot x={160} y={34} />
      <Dot x={220} y={130} />
    </>
  ),
};

export function ServiceArt({ art }: { art: Art }) {
  return (
    <svg viewBox="0 0 320 180" className="h-auto w-full text-foreground" aria-hidden>
      <Guides />
      {arts[art]}
    </svg>
  );
}
