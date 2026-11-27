import type { Project } from "@/data/profile";

const A = "#ff5a1f";
const W = "#f6f4ef";
const G = "#4a4a4a";

const mono = { fontFamily: "var(--font-jetbrains), monospace" };

function Drone() {
  return (
    <svg viewBox="0 0 400 300" className="size-full" style={mono}>
      <path d="M30 255 C 110 235, 150 160, 215 135 S 330 70, 372 42" fill="none" stroke={W} strokeWidth="2.5" />
      {[[30, 255], [118, 222], [215, 135], [300, 86]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={W} />
      ))}
      <path d="M215 135 C 260 128, 300 128, 360 150" fill="none" stroke={A} strokeWidth="2.5" strokeDasharray="7 6" />
      <g transform="translate(360 150)">
        <line x1="-14" y1="-14" x2="14" y2="14" stroke={A} strokeWidth="3" />
        <line x1="14" y1="-14" x2="-14" y2="14" stroke={A} strokeWidth="3" />
        {[[-14, -14], [14, -14], [-14, 14], [14, 14]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="none" stroke={A} strokeWidth="2.5" />
        ))}
        <rect x="-5" y="-5" width="10" height="10" fill={A} />
      </g>
      <line x1="320" y1="64" x2="320" y2="134" stroke={A} strokeWidth="1.5" strokeDasharray="2 4" />
      <text x="30" y="34" fill={W} fontSize="11" letterSpacing="2">TRUE PATH ——</text>
      <text x="30" y="52" fill={A} fontSize="11" letterSpacing="2">SPOOFED - - -</text>
      <g transform="translate(180 200)">
        <rect width="170" height="44" fill={A} />
        <text x="12" y="19" fill="#111" fontSize="11" fontWeight="700" letterSpacing="1.5">▲ SPOOF DETECTED</text>
        <text x="12" y="34" fill="#111" fontSize="10" letterSpacing="1">residual &gt; threshold</text>
      </g>
    </svg>
  );
}

function Vision() {
  const bars = [
    ["PLASTIC", 0.9],
    ["PAPER", 0.06],
    ["METAL", 0.03],
    ["GLASS", 0.02],
  ] as const;
  return (
    <svg viewBox="0 0 400 300" className="size-full" style={mono}>
      <path
        d="M118 70 h28 v22 c0 10 22 18 22 40 v104 c0 8 -6 14 -14 14 h-66 c-8 0 -14 -6 -14 -14 v-104 c0 -22 22 -30 22 -40 z"
        fill="none"
        stroke={W}
        strokeWidth="2.5"
      />
      <rect x="92" y="150" width="80" height="40" fill="none" stroke={W} strokeWidth="1.5" strokeDasharray="4 4" />
      <rect x="62" y="52" width="140" height="210" fill="none" stroke={A} strokeWidth="3" />
      <rect x="62" y="34" width="92" height="20" fill={A} />
      <text x="70" y="48" fill="#111" fontSize="11" fontWeight="700" letterSpacing="1">PLASTIC</text>
      {bars.map(([label, p], i) => (
        <g key={label} transform={`translate(232 ${86 + i * 44})`}>
          <text y="-6" fill={i === 0 ? A : W} fontSize="10" letterSpacing="2">{label}</text>
          <rect width="140" height="10" fill={G} />
          <rect width={Math.max(4, 140 * p)} height="10" fill={i === 0 ? A : W} />
        </g>
      ))}
    </svg>
  );
}

function Medical() {
  const particles = Array.from({ length: 22 }, (_, i) => {
    const a = (i * 137.5 * Math.PI) / 180;
    const r = 30 + ((i * 53) % 95);
    return [200 + Math.cos(a) * r * 1.25, 150 + Math.sin(a) * r * 0.9, a] as const;
  });
  return (
    <svg viewBox="0 0 400 300" className="size-full" style={mono}>
      <ellipse cx="200" cy="150" rx="150" ry="112" fill="none" stroke={W} strokeWidth="2.5" />
      <path d="M200 40 C 185 90, 215 120, 200 150 S 185 220, 200 262" fill="none" stroke={W} strokeWidth="1.5" opacity="0.6" />
      <path d="M90 110 C 130 100, 150 130, 120 160 M310 110 C 270 100, 250 130, 280 160" fill="none" stroke={W} strokeWidth="1.5" opacity="0.5" />
      {particles.map(([x, y, a], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x + Math.cos(a + 2) * 12} y2={y + Math.sin(a + 2) * 12} stroke={W} strokeWidth="1" opacity="0.5" />
          <circle cx={x} cy={y} r="2.5" fill={W} />
        </g>
      ))}
      <path
        d="M236 100 c 30 -6 52 16 48 40 c -3 24 -26 40 -50 34 c -22 -6 -32 -28 -24 -48 c 5 -14 14 -24 26 -26 z"
        fill={A}
        fillOpacity="0.35"
        stroke={A}
        strokeWidth="3"
      />
      <line x1="284" y1="126" x2="330" y2="70" stroke={A} strokeWidth="1.5" />
      <rect x="284" y="44" width="108" height="26" fill={A} />
      <text x="292" y="61" fill="#111" fontSize="10.5" fontWeight="700" letterSpacing="1">TUMOUR FOUND</text>
      <text x="16" y="286" fill={W} fontSize="10" letterSpacing="2" opacity="0.7">PSO SEGMENTATION</text>
    </svg>
  );
}

function Data() {
  const bars = [30, 52, 78, 112, 150, 128, 96, 64, 40, 22];
  return (
    <svg viewBox="0 0 400 300" className="size-full" style={mono}>
      <line x1="40" y1="250" x2="370" y2="250" stroke={W} strokeWidth="2" />
      <line x1="40" y1="250" x2="40" y2="40" stroke={W} strokeWidth="2" />
      {bars.map((h, i) => (
        <rect key={i} x={52 + i * 31} y={250 - h} width="24" height={h} fill={i === 4 ? A : W} opacity={i === 4 ? 1 : 0.85} />
      ))}
      <path d="M64 230 L 125 180 L 188 120 L 250 110 L 312 160 L 360 210" fill="none" stroke={A} strokeWidth="2.5" />
      {[[64, 230], [125, 180], [188, 120], [250, 110], [312, 160], [360, 210]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4.5" fill="#111" stroke={A} strokeWidth="2.5" />
      ))}
      <text x="52" y="34" fill={W} fontSize="11" letterSpacing="2">EDA · CORRELATION</text>
      <text x="290" y="276" fill={A} fontSize="11" letterSpacing="2">n = 27k+</text>
    </svg>
  );
}

function Web() {
  return (
    <svg viewBox="0 0 400 300" className="size-full" style={mono}>
      <rect x="28" y="28" width="344" height="244" fill="none" stroke={W} strokeWidth="2.5" />
      <line x1="28" y1="54" x2="372" y2="54" stroke={W} strokeWidth="2" />
      {[44, 60, 76].map((x) => (
        <circle key={x} cx={x} cy="41" r="4.5" fill={x === 44 ? A : W} />
      ))}
      <rect x="100" y="35" width="200" height="12" fill={G} />
      {[0, 1, 2].map((i) => {
        const x = 48 + i * 106;
        return (
          <g key={i} transform={`translate(${x} 76)`}>
            <rect width="92" height="170" fill="none" stroke={W} strokeWidth="1.5" />
            <rect x="8" y="8" width="76" height="70" fill={i === 1 ? A : G} />
            <g transform="translate(46 50)" fill={i === 1 ? "#111" : W}>
              <path d="M-18 -4 L -16 -26 L -4 -14 Z M18 -4 L 16 -26 L 4 -14 Z" />
              <circle r="17" />
            </g>
            <rect x="8" y="90" width="60" height="7" fill={W} />
            <rect x="8" y="104" width="40" height="7" fill={G} />
            <rect x="8" y="140" width="76" height="20" fill={i === 1 ? A : "none"} stroke={i === 1 ? A : W} strokeWidth="1.5" />
            <text x="20" y="154" fill={i === 1 ? "#111" : W} fontSize="9" fontWeight="700" letterSpacing="1.5">ADD TO CART</text>
          </g>
        );
      })}
    </svg>
  );
}

const arts: Record<Project["art"], () => React.JSX.Element> = {
  drone: Drone,
  vision: Vision,
  medical: Medical,
  data: Data,
  web: Web,
};

export function ProjectArt({ art }: { art: Project["art"] }) {
  const Art = arts[art];
  return (
    <div className="theme-dark bg-grid flex size-full items-center justify-center bg-bg p-4">
      <Art />
    </div>
  );
}
