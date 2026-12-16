import { useEffect, useRef, useState } from 'react';
import { DaVinciSketch } from '@/components/DaVinciSketch';

/*
 * A 3D point cloud rendered on a 2D canvas. The same points morph between
 * four shapes (Python code, neural network, Linux server, mapped room),
 * rotate slowly and follow the pointer. Click to jump to the next shape.
 * With prefers-reduced-motion it shows a still neural network.
 */

const N = 2400;
const HOLD = 3800; // ms a shape stays still
const MORPH = 1500; // ms to morph to the next one
const CAMERA = 4.2;

type Shape = {
  pos: Float32Array; // N * 3
  accent: Uint8Array; // 1 = drawn in the laser color
  phase: Float32Array; // pulse phase for accent points
};

// Deterministic PRNG so shapes look the same on every load.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeShape(fill: (i: number, set: (x: number, y: number, z: number, accent?: boolean, phase?: number) => void) => void): Shape {
  const pos = new Float32Array(N * 3);
  const accent = new Uint8Array(N);
  const phase = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    fill(i, (x, y, z, a = false, p = 0) => {
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      accent[i] = a ? 1 : 0;
      phase[i] = p;
    });
  }
  return { pos, accent, phase };
}

/* Python code floating as stepped slabs: indentation becomes depth. */
function codeShape(): Shape {
  const r = mulberry32(11);
  // [indent, tokens as [length, isKeyword]]
  const lines: [number, [number, boolean][]][] = [
    [0, [[0.22, false], [0.3, false]]],                    // import torch
    [0, []],
    [0, [[0.2, true], [0.42, false], [0.3, false]]],       // def train(model, data):
    [1, [[0.2, true], [0.3, false], [0.12, true], [0.3, false]]], // for batch in data:
    [2, [[0.3, false], [0.12, false], [0.5, false]]],      // loss = model(batch)
    [2, [[0.55, false]]],                                  // loss.backward()
    [2, [[0.6, false]]],                                   // optimizer.step()
    [1, [[0.3, true], [0.3, false]]],                      // return model
  ];
  const tokens: { x0: number; x1: number; y: number; z: number; kw: boolean }[] = [];
  lines.forEach(([indent, toks], li) => {
    let x = -1 + indent * 0.28;
    const y = 0.8 - li * 0.23;
    const z = 0.15 - indent * 0.28;
    toks.forEach(([len, kw]) => {
      tokens.push({ x0: x, x1: x + len, y, z, kw });
      x += len + 0.07;
    });
  });
  const total = tokens.reduce((a, t) => a + (t.x1 - t.x0), 0);
  return makeShape((i, set) => {
    const u = r();
    if (u < 0.2) {
      // window frame behind the code
      const side = Math.floor(r() * 4);
      const t = r();
      const [x, y] =
        side === 0 ? [-1.15 + t * 2.4, 1.05] : side === 1 ? [-1.15 + t * 2.4, -1.05] : side === 2 ? [-1.15, -1.05 + t * 2.1] : [1.25, -1.05 + t * 2.1];
      set(x, y, 0.3, false);
      return;
    }
    if (u < 0.23) {
      // window buttons
      const b = Math.floor(r() * 3);
      const a = r() * Math.PI * 2;
      set(-1.02 + b * 0.09 + Math.cos(a) * 0.025, 0.95 + Math.sin(a) * 0.025, 0.3, b === 0);
      return;
    }
    let d = r() * total;
    for (const t of tokens) {
      const len = t.x1 - t.x0;
      if (d <= len) {
        set(t.x0 + d, t.y + (r() - 0.5) * 0.07, t.z + (r() - 0.5) * 0.03, t.kw, r() * 6);
        return;
      }
      d -= len;
    }
    set(0, 0, 0);
  });
}

/* Neural network: four layers of nodes, points along the weights. */
function neuralShape(): Shape {
  const r = mulberry32(23);
  const counts = [4, 7, 7, 3];
  const radii = [0.55, 0.85, 0.85, 0.4];
  const layers = counts.map((n, l) =>
    Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2 + l * 0.4;
      return [-1.2 + l * 0.8, Math.cos(a) * radii[l], Math.sin(a) * radii[l]] as const;
    }),
  );
  return makeShape((i, set) => {
    if (r() < 0.38) {
      const l = Math.floor(r() * layers.length);
      const [x, y, z] = layers[l][Math.floor(r() * layers[l].length)];
      // point on a small sphere around the node
      const th = r() * Math.PI * 2;
      const ph = Math.acos(2 * r() - 1);
      const rad = 0.07;
      set(x + rad * Math.sin(ph) * Math.cos(th), y + rad * Math.cos(ph), z + rad * Math.sin(ph) * Math.sin(th));
      return;
    }
    const l = Math.floor(r() * (layers.length - 1));
    const a = layers[l][Math.floor(r() * layers[l].length)];
    const b = layers[l + 1][Math.floor(r() * layers[l + 1].length)];
    const t = r();
    const active = r() < 0.16;
    set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, active, (l + t) * 2.2);
  });
}

/* Linux server rack with blinking status LEDs. */
function serverShape(): Shape {
  const r = mulberry32(37);
  const W = 0.62;
  const H = 1.05;
  const D = 0.55;
  const units = 8;
  const edges: [number, number, number, number, number, number][] = [];
  const xs = [-W, W];
  const ys = [-H, H];
  const zs = [-D, D];
  for (const y of ys) for (const z of zs) edges.push([-W, y, z, W, y, z]);
  for (const x of xs) for (const z of zs) edges.push([x, -H, z, x, H, z]);
  for (const x of xs) for (const y of ys) edges.push([x, y, -D, x, y, D]);
  return makeShape((i, set) => {
    const u = r();
    if (u < 0.32) {
      const [x0, y0, z0, x1, y1, z1] = edges[Math.floor(r() * edges.length)];
      const t = r();
      set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t);
      return;
    }
    const unit = Math.floor(r() * units);
    const uy = -H + ((unit + 0.5) / units) * 2 * H;
    if (u < 0.72) {
      // front panel: unit separators and drive bays
      const t = r();
      if (r() < 0.5) set(-W + t * 2 * W, uy - H / units, D);
      else set(-W + 0.1 + t * 0.9, uy + (r() - 0.5) * 0.08, D);
      return;
    }
    if (u < 0.82) {
      // status LEDs
      const a = r() * Math.PI * 2;
      const led = Math.floor(r() * 2);
      set(W - 0.14 - led * 0.12 + Math.cos(a) * 0.025, uy + Math.sin(a) * 0.025, D + 0.01, true, unit * 1.7 + led * 3.1);
      return;
    }
    // sparse side panels for volume
    const side = r() < 0.5 ? -W : W;
    set(side, -H + r() * 2 * H, -D + r() * 2 * D);
  });
}

/* A room scanned by lidar: extruded walls, scanned floor, robot path. */
function roomShape(): Shape {
  const r = mulberry32(53);
  const walls: [number, number, number, number][] = [
    [0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0],
    [0.45, 0, 0.45, 0.3], [0.45, 0.42, 0.45, 1],
    [0, 0.55, 0.2, 0.55], [0.32, 0.55, 0.45, 0.55],
    [0.45, 0.45, 0.7, 0.45], [0.82, 0.45, 1, 0.45],
  ];
  const path: [number, number][] = [
    [0.18, 0.86], [0.26, 0.72], [0.26, 0.48], [0.35, 0.38], [0.55, 0.36], [0.76, 0.3], [0.76, 0.58], [0.88, 0.64],
  ];
  const map = (x: number, z: number): [number, number] => [-1.3 + x * 2.6, -0.75 + z * 1.5];
  const wallLens = walls.map(([a, b, c, d]) => Math.hypot(c - a, d - b));
  const wallTotal = wallLens.reduce((a, b) => a + b, 0);
  const pathLens = path.slice(1).map((p, k) => Math.hypot(p[0] - path[k][0], p[1] - path[k][1]));
  const pathTotal = pathLens.reduce((a, b) => a + b, 0);
  const pick = (lens: number[], total: number) => {
    let d = r() * total;
    for (let k = 0; k < lens.length; k++) {
      if (d <= lens[k]) return [k, d / lens[k]] as const;
      d -= lens[k];
    }
    return [lens.length - 1, 1] as const;
  };
  return makeShape((i, set) => {
    const u = r();
    if (u < 0.8) {
      const [k, t] = pick(wallLens, wallTotal);
      const [a, b, c, d] = walls[k];
      const [x, z] = map(a + (c - a) * t, b + (d - b) * t);
      set(x, -0.3 + r() * 0.5, z);
      return;
    }
    if (u < 0.88) {
      const [x, z] = map(r(), r());
      set(x, -0.3, z);
      return;
    }
    const [k, t] = pick(pathLens, pathTotal);
    const [x, z] = map(path[k][0] + (path[k + 1][0] - path[k][0]) * t, path[k][1] + (path[k + 1][1] - path[k][1]) * t);
    set(x, -0.28, z, true, (k + t) * 1.5);
  });
}

const color = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function PointCloud({ label, shapeNames }: { label: string; shapeNames: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nextRef = useRef<() => void>(() => {});
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shapes = [codeShape(), neuralShape(), serverShape(), roomShape()];
    const r = mulberry32(99);
    const wobble = Float32Array.from({ length: N * 3 }, () => (r() - 0.5) * 0.9);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let ink = '';
    let laser = '';
    const readColors = () => {
      ink = color('--foreground');
      laser = color('--primary');
    };
    readColors();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pointer tilt, smoothed.
    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let from = reduced ? 1 : 0;
    let to = from;
    let morphStart = -Infinity;
    let holdStart = performance.now();
    setCurrent(from);

    const startMorph = (now: number) => {
      to = (from + 1) % shapes.length;
      morphStart = now;
      setCurrent(to);
    };
    nextRef.current = () => {
      if (to === from) startMorph(performance.now());
    };

    const cur = new Float32Array(N * 3);
    const draw = (now: number) => {
      // shape interpolation
      let p = 1;
      if (to !== from) {
        p = Math.min(1, (now - morphStart) / MORPH);
        if (p >= 1) {
          from = to;
          holdStart = now;
        }
      } else if (!reduced && now - holdStart > HOLD) {
        startMorph(now);
        p = 0;
      }
      const a = shapes[from].pos;
      const b = shapes[to].pos;
      const e = ease(p);
      const bulge = Math.sin(Math.PI * e);
      for (let k = 0; k < N * 3; k++) cur[k] = a[k] + (b[k] - a[k]) * e + wobble[k] * bulge;

      px += (tx - px) * 0.05;
      py += (ty - py) * 0.05;
      const yaw = (reduced ? 0.6 : now * 0.00018) + px * 0.5;
      const pitch = -0.32 + py * 0.25;
      const cyw = Math.cos(yaw);
      const syw = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      const cx = w >= 1024 ? w * 0.68 : w * 0.5;
      const cy = 64 + (h - 64) * 0.5;
      const f = Math.min((h - 90) * 0.42, w * (w >= 1024 ? 0.26 : 0.36)) * CAMERA;

      ctx.clearRect(0, 0, w, h);
      const accentShape = p < 0.5 ? shapes[from] : shapes[to];
      const t = now * 0.003;

      ctx.fillStyle = `hsl(${ink})`;
      for (let pass = 0; pass < 2; pass++) {
        if (pass === 1) ctx.fillStyle = `hsl(${laser})`;
        for (let i = 0; i < N; i++) {
          const isAccent = accentShape.accent[i] === 1;
          if ((pass === 1) !== isAccent) continue;
          const x = cur[i * 3];
          const y = cur[i * 3 + 1];
          const z = cur[i * 3 + 2];
          // rotate around Y, then X
          const x1 = x * cyw + z * syw;
          const z1 = -x * syw + z * cyw;
          const y2 = y * cp - z1 * sp;
          const z2 = y * sp + z1 * cp;
          const depth = CAMERA + z2;
          const sx = cx + (x1 * f) / depth;
          const sy = cy - (y2 * f) / depth;
          const near = CAMERA / depth; // ~0.75..1.35
          let alpha = Math.max(0.18, Math.min(1, (near - 0.7) * 1.6));
          if (isAccent) alpha = 0.35 + 0.65 * Math.max(0, Math.sin(t - accentShape.phase[i]));
          const s = (isAccent ? 2.6 : 1.8) * near;
          ctx.globalAlpha = alpha;
          ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let visible = true;
    let frames = 0;
    const loop = (now: number) => {
      // Re-read the palette now and then so CSS/theme changes always apply.
      if (frames++ % 45 === 0) readColors();
      draw(now);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    const mo = new MutationObserver(() => {
      readColors();
      if (reduced) draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        onClick={() => nextRef.current()}
        className="block h-full w-full cursor-pointer"
      />
      <DaVinciSketch
        shape={current}
        className="pointer-events-none absolute left-[4%] top-1/2 hidden w-[min(40vw,34rem)] -translate-y-1/2 lg:block"
      />
      <p
        aria-hidden
        className="pointer-events-none absolute bottom-4 right-6 flex items-center gap-2 text-[0.9375rem] font-semibold lg:right-[8%]"
      >
        <span className="h-2 w-2 bg-primary" />
        <span key={current} className="animate-label-in">
          {shapeNames[current]}
        </span>
      </p>
    </div>
  );
}
