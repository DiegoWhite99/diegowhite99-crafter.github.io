import { useId, type CSSProperties, type ReactNode } from 'react';

/*
 * A notebook sketch, in the manner of Leonardo's codices, that draws itself
 * next to the point cloud. One study per cloud shape:
 *   0 code    → golden spiral built from Fibonacci squares, with fib() in mirror writing
 *   1 neural  → branching study of a tree whose tips are neurons
 *   2 server  → a meshing gear train that starts turning once drawn
 *   3 room    → a circular town plan (after his map of Imola) with the robot's route
 */

const TOTAL = 2600; // ms to draw one sketch
const W = 420;
const H = 340;
const f = (n: number) => n.toFixed(1);

type Kind = 'ink' | 'fine' | 'guide' | 'accent';

const P = ({ d, k = 'ink', at = 0, dur = 0.3, w }: { d: string; k?: Kind; at?: number; dur?: number; w?: number }) => (
  <path
    d={d}
    pathLength={k === 'guide' ? undefined : 1}
    className={`sk sk-${k}`}
    style={{ '--t': `${Math.round(at * TOTAL)}ms`, '--d': `${Math.round(dur * TOTAL)}ms`, strokeWidth: w } as CSSProperties}
  />
);

const Dot = ({ x, y, r = 3, at = 0.9 }: { x: number; y: number; r?: number; at?: number }) => (
  <circle cx={x} cy={y} r={r} className="sk-dot" style={{ '--t': `${Math.round(at * TOTAL)}ms` } as CSSProperties} />
);

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const circle = (cx: number, cy: number, r: number) =>
  `M${f(cx + r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx - r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx + r)} ${f(cy)}`;

const polar = (cx: number, cy: number, r: number, a: number): [number, number] => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];

/** Parallel pen hatching inside a circle. */
const hatchCircle = (cx: number, cy: number, r: number, gap = 4.5, angle = -0.8) => {
  const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
  let d = '';
  for (let o = -r + gap / 2; o < r; o += gap) {
    const half = Math.sqrt(r * r - o * o) * 0.92;
    const [mx, my] = [cx - uy * o, cy + ux * o];
    d += `M${f(mx - ux * half)} ${f(my - uy * half)}L${f(mx + ux * half)} ${f(my + uy * half)}`;
  }
  return d;
};

/** 45° hatching inside an axis-aligned rectangle. */
const hatchRect = (x: number, y: number, w: number, h: number, gap = 4.5) => {
  let d = '';
  for (let s = x + y + gap; s < x + w + y + h; s += gap) {
    const ax = Math.min(x + w, s - y);
    const bx = Math.max(x, s - (y + h));
    d += `M${f(ax)} ${f(s - ax)}L${f(bx)} ${f(s - bx)}`;
  }
  return d;
};

/* 0 · Code: golden spiral, with the function that generates it written backwards. */
function SpiralStudy({ uid }: { uid: string }) {
  const fib = [1, 1, 2, 3, 5, 8, 13];
  const dirs = ['r', 'd', 'l', 'u'] as const;
  const squares: { x: number; y: number; n: number; dir: (typeof dirs)[number] }[] = [{ x: 0, y: 0, n: 1, dir: 'u' }];
  const b = { x0: 0, y0: 0, x1: 1, y1: 1 };
  for (let i = 1; i < fib.length; i++) {
    const n = fib[i];
    const dir = dirs[(i - 1) % 4];
    if (dir === 'r') {
      squares.push({ x: b.x1, y: b.y0, n, dir });
      b.x1 += n;
    } else if (dir === 'd') {
      squares.push({ x: b.x0, y: b.y1, n, dir });
      b.y1 += n;
    } else if (dir === 'l') {
      squares.push({ x: b.x0 - n, y: b.y0, n, dir });
      b.x0 -= n;
    } else {
      squares.push({ x: b.x0, y: b.y0 - n, n, dir });
      b.y0 -= n;
    }
  }
  const s = 13;
  const X0 = 34;
  const Y0 = (H - (b.y1 - b.y0) * s) / 2;
  const X = (u: number) => X0 + (u - b.x0) * s;
  const Y = (v: number) => Y0 + (v - b.y0) * s;

  // Quarter arcs, each centred on the inner corner of its square, chained end to end.
  let [sx, sy] = [0, 1];
  let spiral = `M${f(X(sx))} ${f(Y(sy))}`;
  for (const q of squares) {
    const [cx, cy] = q.dir === 'r' ? [q.x, q.y + q.n] : q.dir === 'd' ? [q.x, q.y] : q.dir === 'l' ? [q.x + q.n, q.y] : [q.x + q.n, q.y + q.n];
    const [vx, vy] = [sx - cx, sy - cy];
    [sx, sy] = [cx - vy, cy + vx];
    spiral += `A${q.n * s} ${q.n * s} 0 0 1 ${f(X(sx))} ${f(Y(sy))}`;
  }

  const code = ['def fib(n):', '  if n < 2: return n', '  return fib(n-1) + fib(n-2)'];
  return (
    <>
      {squares.map((q, i) => (
        <P key={i} k="guide" at={0.02 * (squares.length - i)} d={`M${f(X(q.x))} ${f(Y(q.y))}h${q.n * s}v${q.n * s}h${-q.n * s}Z`} />
      ))}
      <P k="ink" at={0} dur={0.3} d={`M${f(X(b.x0))} ${f(Y(b.y0))}H${f(X(b.x1))}V${f(Y(b.y1))}H${f(X(b.x0))}Z`} />
      <P k="guide" at={0.15} d={`M${f(X(b.x0))} ${f(Y(b.y0))}L${f(X(b.x1))} ${f(Y(b.y1))}`} />
      <P k="ink" at={0.28} dur={0.5} w={1.7} d={spiral} />
      {squares.slice(0, 3).map((q, i) => (
        <P key={i} k="fine" at={0.72 + i * 0.04} dur={0.18} d={hatchRect(X(q.x), Y(q.y), q.n * s, q.n * s, 3.2)} />
      ))}
      <Dot x={X(squares[1].x)} y={Y(squares[1].y + 1)} at={0.8} />

      {/* Mirror writing, revealed right to left the way Leonardo wrote. */}
      <g transform="scale(-1 1)">
        <clipPath id={`${uid}-code`}>
          <rect x={-W + 6} y={118} width={W - 236} height={78} className="sk-reveal" style={{ '--t': `${0.55 * TOTAL}ms`, '--d': `${0.4 * TOTAL}ms` } as CSSProperties} />
        </clipPath>
        <g clipPath={`url(#${uid}-code)`}>
          {code.map((line, i) => (
            <text key={i} x={-W + 8} y={142 + i * 24} className="sk-text" xmlSpace="preserve">
              {line}
            </text>
          ))}
        </g>
      </g>
      <P k="fine" at={0.92} dur={0.08} d={`M246 ${f(212)}H408`} />
    </>
  );
}

/* 1 · Neural network: a branching study whose last branches end in neurons. */
function TreeStudy(_: { uid: string }) {
  const r = rng(11);
  const branches: ReactNode[] = [];
  const tips: [number, number][] = [];
  const MAX = 6;
  const grow = (x: number, y: number, ang: number, len: number, depth: number, w: number) => {
    const [x2, y2] = polar(x, y, len, ang);
    const bend = (r() - 0.5) * len * 0.18;
    const [mx, my] = [(x + x2) / 2 - Math.sin(ang) * bend, (y + y2) / 2 + Math.cos(ang) * bend];
    branches.push(
      <P key={branches.length} k="ink" w={w} at={0.06 + depth * 0.095} dur={0.13} d={`M${f(x)} ${f(y)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`} />,
    );
    if (depth === MAX) return void tips.push([x2, y2]);
    const n = depth > 1 && r() < 0.28 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = 0.36 + r() * 0.16;
      const a = ang + (n === 2 ? (i ? spread : -spread) : (i - 1) * spread * 1.15) + (r() - 0.5) * 0.12;
      grow(x2, y2, a, len * (0.7 + r() * 0.08), depth + 1, Math.max(0.6, w * 0.68));
    }
  };
  grow(210, 318, -Math.PI / 2, 74, 0, 4.2);
  tips.sort((a, b) => Math.atan2(a[1] - 318, a[0] - 210) - Math.atan2(b[1] - 318, b[0] - 210));
  const canopy = tips.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');

  return (
    <>
      <P k="guide" at={0} d={circle(210, 150, 128)} />
      <P k="guide" at={0.05} d="M210 330V18" />
      <P k="fine" at={0} dur={0.2} d="M120 320Q165 314 210 318T300 320" />
      <P k="fine" at={0.1} dur={0.15} d={`M204 318L206 300M214 318L213 296M200 312L215 306M201 302L216 296`} />
      {branches}
      <P k="guide" at={0.78} d={canopy} />
      {tips.map(([x, y], i) => (
        <Dot key={i} x={x} y={y} r={2.4} at={0.74 + (i / tips.length) * 0.16} />
      ))}
    </>
  );
}

/* 2 · Linux server: a gear train. Pitch radii follow the tooth counts, so the teeth mesh. */
function gearOutline(cx: number, cy: number, teeth: number, rp: number, phase: number) {
  const step = (2 * Math.PI) / teeth;
  const [ro, rr] = [rp + 6, rp - 6];
  let d = '';
  for (let k = 0; k < teeth; k++) {
    const c = phase + k * step;
    const pts = [
      polar(cx, cy, rr, c - step / 2),
      polar(cx, cy, rr, c - step * 0.24),
      polar(cx, cy, ro, c - step * 0.13),
      polar(cx, cy, ro, c + step * 0.13),
      polar(cx, cy, rr, c + step * 0.24),
    ];
    d += pts.map(([x, y], i) => `${k === 0 && i === 0 ? 'M' : 'L'}${f(x)} ${f(y)}`).join('');
  }
  return d + 'Z';
}

function GearStudy(_: { uid: string }) {
  const deg = Math.PI / 180;
  const big = { cx: 138, cy: 196, teeth: 18, rp: 90, phase: 0 };
  const [mx, my] = polar(big.cx, big.cy, 145, -30 * deg);
  const mid = { cx: mx, cy: my, teeth: 11, rp: 55, phase: (150 - 4 * (360 / 11)) * deg };
  const gapAngle = mid.phase / deg + 180 / 11; // a gap of the middle gear
  const [sx, sy] = polar(mid.cx, mid.cy, 95, gapAngle * deg);
  const small = { cx: sx, cy: sy, teeth: 8, rp: 40, phase: (gapAngle + 180) * deg };
  const gears = [
    { ...big, spokes: 6, period: 24, reverse: false, at: 0.05 },
    { ...mid, spokes: 5, period: (24 * 11) / 18, reverse: true, at: 0.3 },
    { ...small, spokes: 4, period: (24 * 8) / 18, reverse: false, at: 0.5 },
  ];
  return (
    <>
      <P k="guide" at={0} d={`M${f(big.cx)} ${f(big.cy)}L${f(mid.cx)} ${f(mid.cy)}L${f(small.cx)} ${f(small.cy)}`} />
      {gears.map((g, i) => (
        <P key={`pitch${i}`} k="guide" at={0.04 * i} d={circle(g.cx, g.cy, g.rp)} />
      ))}
      {gears.map((g, i) => {
        const inner = g.rp - 15;
        const hub = Math.max(9, g.rp * 0.17);
        const spokes = Array.from({ length: g.spokes }, (_, k) => {
          const a = g.phase + (k * 2 * Math.PI) / g.spokes;
          const [x1, y1] = polar(g.cx, g.cy, hub, a);
          const [x2, y2] = polar(g.cx, g.cy, inner, a);
          return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
        }).join('');
        return (
          <g
            key={i}
            className="sk-gear"
            style={{
              transformOrigin: `${f(g.cx)}px ${f(g.cy)}px`,
              '--p': `${g.period}s`,
              '--t': `${TOTAL}ms`,
              animationDirection: g.reverse ? 'reverse' : 'normal',
            } as CSSProperties}
          >
            <P k="ink" at={g.at} dur={0.4} w={1.4} d={gearOutline(g.cx, g.cy, g.teeth, g.rp, g.phase)} />
            <P k="fine" at={g.at + 0.2} dur={0.2} d={circle(g.cx, g.cy, inner)} />
            <P k="ink" at={g.at + 0.25} dur={0.2} d={spokes} />
            <P k="ink" at={g.at + 0.3} dur={0.12} d={circle(g.cx, g.cy, hub)} />
            <P k="fine" at={g.at + 0.36} dur={0.12} d={hatchCircle(g.cx, g.cy, hub - 1.5, 3)} />
          </g>
        );
      })}
      {gears.map((g, i) => (
        <Dot key={`c${i}`} x={g.cx} y={g.cy} r={2} at={0.86} />
      ))}
    </>
  );
}

/* 3 · Mapped room: a circular town plan, its wind lines and the robot's route through it. */
function MapStudy(_: { uid: string }) {
  const [cx, cy, R] = [210, 170, 128];
  const r = rng(5);
  const ticks = Array.from({ length: 64 }, (_, i) => {
    const a = (i / 64) * Math.PI * 2;
    const [x1, y1] = polar(cx, cy, R, a);
    const [x2, y2] = polar(cx, cy, R + (i % 8 === 0 ? 12 : i % 2 ? 4 : 7), a);
    return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;
  }).join('');
  const winds = Array.from({ length: 8 }, (_, i) => {
    const [x, y] = polar(cx, cy, R, (i / 8) * Math.PI * 2);
    return `M${cx} ${cy}L${f(x)} ${f(y)}`;
  }).join('');
  const wallPts = Array.from({ length: 9 }, (_, i) => polar(cx + 6, cy - 4, 64 + (r() - 0.5) * 18, (i / 9) * Math.PI * 2 + 0.2));
  const wall = wallPts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('') + 'Z';
  const blocks: [number, number, number, number][] = [
    [-42, -40, 26, 18],
    [-8, -48, 22, 16],
    [22, -30, 20, 24],
    [-50, 4, 22, 22],
    [12, 18, 28, 18],
    [-14, 30, 18, 16],
  ];
  const route: [number, number][] = [
    [-122, 44],
    [-84, 32],
    [-62, 12],
    [-34, 16],
    [-18, -6],
    [4, -16],
    [10, 6],
    [38, 8],
    [48, -10],
  ];
  const routeD = route.map(([x, y], i) => `${i ? 'L' : 'M'}${f(cx + x)} ${f(cy + y)}`).join('');
  const end = route[route.length - 1];

  return (
    <>
      <P k="ink" at={0} dur={0.3} w={1.5} d={circle(cx, cy, R)} />
      <P k="fine" at={0.05} dur={0.3} d={circle(cx, cy, R + 12)} />
      <P k="fine" at={0.15} dur={0.3} d={ticks} />
      <P k="guide" at={0.2} d={winds} />
      <P k="ink" at={0.3} dur={0.25} d="M92 230C140 214 160 236 206 222S274 180 330 168" />
      <P k="ink" at={0.34} dur={0.25} d="M94 238C142 222 162 244 208 230S276 188 332 176" />
      <P k="fine" at={0.4} dur={0.2} d="M120 233l6 3M150 230l6 3M182 233l6 3M230 220l6 3M262 198l6 3M296 182l6 3" />
      <P k="ink" at={0.42} dur={0.3} w={1.8} d={wall} />
      {wallPts.map(([x, y], i) => (
        <P key={i} k="ink" at={0.6 + i * 0.01} dur={0.08} d={circle(x, y, 3.2)} />
      ))}
      {blocks.map(([x, y, w, h], i) => (
        <g key={i}>
          <P k="ink" at={0.55 + i * 0.03} dur={0.1} w={1} d={`M${cx + x} ${cy + y}h${w}v${h}h${-w}Z`} />
          <P k="fine" at={0.62 + i * 0.03} dur={0.1} d={hatchRect(cx + x, cy + y, w, h, 3.4)} />
        </g>
      ))}
      <P k="accent" at={0.74} dur={0.22} d={routeD} />
      <Dot x={cx + route[0][0]} y={cy + route[0][1]} r={2.6} at={0.74} />
      <Dot x={cx + end[0]} y={cy + end[1]} r={4} at={0.96} />
    </>
  );
}

/* Web: a page laid out on a proportion grid, and the cursor that clicks through it. */
function WebStudy(_: { uid: string }) {
  const [x0, y0, x1, y1] = [44, 34, 376, 306];
  const cols = Array.from({ length: 5 }, (_, i) => x0 + 16 + ((x1 - x0 - 32) / 6) * (i + 1));
  const lines = (x: number, y: number, widths: number[], gap = 11) =>
    widths.map((w, i) => `M${x} ${y + i * gap}h${w}`).join('');
  return (
    <>
      {cols.map((x, i) => (
        <P key={i} k="guide" at={0.02 * i} d={`M${f(x)} ${y0 + 26}V${y1}`} />
      ))}
      <P k="guide" at={0.1} d={circle(210, 176, 118)} />
      <P k="ink" at={0} dur={0.3} w={1.5} d={`M${x0 + 10} ${y0}H${x1 - 10}Q${x1} ${y0} ${x1} ${y0 + 10}V${y1 - 10}Q${x1} ${y1} ${x1 - 10} ${y1}H${x0 + 10}Q${x0} ${y1} ${x0} ${y1 - 10}V${y0 + 10}Q${x0} ${y0} ${x0 + 10} ${y0}Z`} />
      <P k="ink" at={0.2} dur={0.15} d={`M${x0} ${y0 + 26}H${x1}`} />
      {[0, 1, 2].map((i) => (
        <P key={i} k="ink" at={0.25 + i * 0.03} dur={0.06} d={circle(x0 + 14 + i * 11, y0 + 13, 3.2)} />
      ))}
      <P k="fine" at={0.3} dur={0.12} d={`M${x0 + 60} ${y0 + 7}h220v12h-220Z`} />
      {/* header */}
      <P k="ink" at={0.34} dur={0.1} d={`M${x0 + 16} ${y0 + 44}h24v10h-24Z`} />
      <P k="fine" at={0.38} dur={0.12} d={`M${x1 - 120} ${y0 + 49}h18M${x1 - 94} ${y0 + 49}h18M${x1 - 68} ${y0 + 49}h18M${x1 - 42} ${y0 + 49}h18`} />
      {/* hero: headline, text and button on the left, image on the right */}
      <P k="ink" at={0.44} dur={0.14} w={2.6} d={lines(x0 + 16, y0 + 86, [124, 96], 16)} />
      <P k="fine" at={0.52} dur={0.12} d={lines(x0 + 16, y0 + 128, [132, 118, 126])} />
      <P k="ink" at={0.58} dur={0.1} d={`M${x0 + 16} ${y0 + 170}h62a9 9 0 0 1 0 18h-62a9 9 0 0 1 0-18Z`} />
      <P k="ink" at={0.46} dur={0.14} d={`M${x0 + 182} ${y0 + 72}h134v112h-134Z`} />
      <P k="fine" at={0.56} dur={0.1} d={`M${x0 + 182} ${y0 + 72}l134 112M${x0 + 316} ${y0 + 72}l-134 112`} />
      {/* cards */}
      {[0, 1, 2].map((i) => {
        const x = x0 + 16 + i * 102;
        return (
          <g key={i}>
            <P k="ink" at={0.64 + i * 0.04} dur={0.1} d={`M${x} ${y0 + 206}h92v52h-92Z`} />
            <P k="fine" at={0.68 + i * 0.04} dur={0.1} d={hatchRect(x, y0 + 206, 92, 22, 4)} />
            <P k="fine" at={0.72 + i * 0.04} dur={0.08} d={lines(x + 8, y0 + 238, [60, 44], 9)} />
          </g>
        );
      })}
      {/* the cursor travels to the button and clicks it */}
      <P k="accent" at={0.78} dur={0.14} d={`M${x1 - 30} ${y1 - 18}C${x1 - 120} ${y1 - 60} ${x0 + 140} ${y0 + 230} ${x0 + 62} ${y0 + 182}`} />
      <P k="accent" at={0.9} dur={0.06} w={1.4} d={`M${x0 + 62} ${y0 + 182}l3 16l4-6l7 0Z`} />
      <P k="accent" at={0.94} dur={0.06} w={1} d={circle(x0 + 62, y0 + 182, 9)} />
    </>
  );
}

const STUDIES = [SpiralStudy, TreeStudy, GearStudy, MapStudy];
export const STUDY_BY_NAME = { code: SpiralStudy, neural: TreeStudy, server: GearStudy, map: MapStudy, web: WebStudy };
export type StudyName = keyof typeof STUDY_BY_NAME;

export function DaVinciSketch({
  shape = 0,
  study,
  className = '',
}: {
  shape?: number;
  study?: StudyName;
  className?: string;
}) {
  const fid = `sk-pen-${useId().replace(/:/g, '')}`;
  const Study = study ? STUDY_BY_NAME[study] : STUDIES[shape % STUDIES.length];
  return (
    <svg key={study ?? shape} viewBox={`0 0 ${W} ${H}`} aria-hidden className={`sketch overflow-visible ${className}`}>
      <defs>
        {/* A slight tremble, like a quill on paper. */}
        <filter id={fid} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed={shape + 3} />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#${fid})`}>
        <Study uid={fid} />
      </g>
    </svg>
  );
}
