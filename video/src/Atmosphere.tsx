import {AbsoluteFill, random} from 'remotion';
import {HEIGHT, WIDTH} from './config';

const BOKEH = Array.from({length: 46}, (_, i) => ({
  x: random(`bx${i}`) * WIDTH,
  y: random(`by${i}`) * HEIGHT,
  r: 20 + random(`br${i}`) * 68,
  vx: (random(`bvx${i}`) * 2.4 - 1.2) * 4,
  vy: -(0.8 + random(`bvy${i}`) * 2.7) * 4,
  a: 0.1 + random(`ba${i}`) * 0.25,
  ph: random(`bp${i}`) * 6.28,
  g: Math.round(184 + random(`bg${i}`) * 33),
  b: Math.round(115 + random(`bb${i}`) * 43),
}));

const wrap = (v: number, size: number, pad: number) => (((v + pad) % (size + 2 * pad)) + size + 2 * pad) % (size + 2 * pad) - pad;

/** Soft, out-of-focus golden lights drifting upwards. */
export const Bokeh: React.FC<{t: number; strength: number}> = ({t, strength}) => (
  <AbsoluteFill style={{mixBlendMode: 'screen', opacity: strength}}>
    {BOKEH.map((b, i) => {
      const x = wrap(b.x + b.vx * t, WIDTH, 120);
      const y = wrap(b.y + b.vy * t, HEIGHT, 120);
      const a = b.a * (0.6 + 0.4 * Math.sin(t * 1.3 + b.ph));
      const col = `255,${b.g},${b.b}`;
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x - b.r,
            top: y - b.r,
            width: b.r * 2,
            height: b.r * 2,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${col},${a * 0.6}) 0%, rgba(${col},${a * 0.7}) 70%, rgba(${col},${a}) 86%, rgba(${col},0) 100%)`,
            filter: 'blur(5px)',
          }}
        />
      );
    })}
  </AbsoluteFill>
);

const DUST = Array.from({length: 160}, (_, i) => ({
  x: random(`dx${i}`), y: random(`dy${i}`), sp: random(`ds${i}`), ph: random(`dp${i}`), a: random(`da${i}`),
}));

/** Tiny glittering motes floating in the light. */
export const Dust: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{mixBlendMode: 'screen'}}>
    {DUST.map((d, i) => {
      const x = wrap(d.x * WIDTH + Math.sin(t * 0.7 + d.ph * 9) * 36, WIDTH, 4);
      const y = wrap(d.y * HEIGHT - t * (16 + d.sp * 44), HEIGHT, 4);
      const a = d.a * (0.5 + 0.5 * Math.sin(t * 3 + d.ph * 20)) * 0.8;
      return (
        <div
          key={i}
          style={{
            position: 'absolute', left: x, top: y, width: 4, height: 4, borderRadius: '50%',
            background: `rgba(255,217,153,${a})`, boxShadow: `0 0 6px rgba(255,200,130,${a})`,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

const Leak: React.FC<{x: number; y: number; r: number; a: number; rgb: string}> = ({x, y, r, a, rgb}) =>
  a <= 0.001 ? null : (
    <div
      style={{
        position: 'absolute', left: x - r * 1.8, top: y - r * 1.8, width: r * 3.6, height: r * 3.6,
        background: `radial-gradient(circle, rgba(${rgb},${a}) 0%, rgba(${rgb},${a * 0.37}) 28%, rgba(${rgb},0) 55%)`,
      }}
    />
  );

/** A faint warm glow breathing in from the right edge. */
export const AmbientGlow: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{mixBlendMode: 'screen'}}>
    <Leak x={WIDTH + 120} y={300 + 300 * Math.sin(t * 0.3)} r={700} a={0.16 + 0.05 * Math.sin(t * 0.9)} rgb="255,115,77" />
  </AbsoluteFill>
);

/** Vignette plus a dark gradient at the bottom so the titles stay readable. */
export const Shade: React.FC<{bottom: number; dim: number}> = ({bottom, dim}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%)'}} />
    <AbsoluteFill
      style={{
        opacity: bottom,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0) 52%, rgba(0,0,0,0.35) 68%, rgba(0,0,0,0.8) 85%, rgba(0,0,0,0.95) 100%)',
      }}
    />
    <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 62% 62% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
  </AbsoluteFill>
);

/** Moving film grain. */
export const Grain: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{mixBlendMode: 'overlay', opacity: 0.35}}>
    <svg width={WIDTH} height={HEIGHT}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 8} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </AbsoluteFill>
);

// ------------------------------------------------------------------
// Love-theme layers
// ------------------------------------------------------------------
const HEARTS = Array.from({length: 22}, (_, i) => ({
  x: random(`hx${i}`) * WIDTH,
  y: random(`hy${i}`) * HEIGHT,
  s: 40 + random(`hs${i}`) * 110,
  vy: -(10 + random(`hv${i}`) * 26),
  ph: random(`hp${i}`) * 6.28,
  a: 0.25 + random(`ha${i}`) * 0.45,
  blur: 2 + random(`hb${i}`) * 7,
  pink: random(`hc${i}`) > 0.5,
}));

const heartD = 'M 50 95 C 20 72 0 52 0 30 C 0 12 14 0 29 0 C 39 0 46 6 50 15 C 54 6 61 0 71 0 C 86 0 100 12 100 30 C 100 52 80 72 50 95 Z';

/** Heart-shaped out-of-focus lights (like a lens with a heart aperture). */
export const HeartBokeh: React.FC<{t: number; strength: number}> = ({t, strength}) =>
  strength <= 0.001 ? null : (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: strength}}>
      {HEARTS.map((h, i) => {
        const y = wrap(h.y + h.vy * t, HEIGHT, 160);
        const x = h.x + Math.sin(t * 0.5 + h.ph) * 20;
        const tw = h.a * (0.65 + 0.35 * Math.sin(t * 1.6 + h.ph));
        const c = h.pink ? '255,150,160' : '255,205,140';
        return (
          <svg
            key={i}
            viewBox="-10 -10 120 120"
            width={h.s}
            height={h.s}
            style={{position: 'absolute', left: x - h.s / 2, top: y - h.s / 2, opacity: tw, filter: `blur(${h.blur}px)`}}
          >
            <defs>
              <radialGradient id={`hg${i}`} cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor={`rgba(${c},0.55)`} />
                <stop offset="75%" stopColor={`rgba(${c},0.75)`} />
                <stop offset="100%" stopColor={`rgba(${c},1)`} />
              </radialGradient>
            </defs>
            <path d={heartD} fill={`url(#hg${i})`} />
          </svg>
        );
      })}
    </AbsoluteFill>
  );

const PETALS = Array.from({length: 20}, (_, i) => {
  const depth = random(`pd${i}`); // 0 = far, 1 = very close
  return {
    depth,
    x: depth > 0.75 ? (random(`px${i}`) < 0.5 ? 0.02 : 0.82) * WIDTH + random(`pxx${i}`) * WIDTH * 0.16 : random(`px${i}`) * WIDTH,
    y0: random(`py${i}`) * (HEIGHT + 400) - 200,
    size: 30 + depth * depth * 95,
    fall: 70 + depth * 170 + random(`pf${i}`) * 50,
    sway: 30 + random(`pw${i}`) * 60,
    spinX: 40 + random(`sx${i}`) * 90,
    spinY: 30 + random(`sy${i}`) * 80,
    spinZ: (random(`sz${i}`) - 0.5) * 80,
    ph: random(`pp${i}`) * 6.28,
    hue: random(`ph${i}`),
  };
}).sort((a, b) => a.depth - b.depth);

const petalD = 'M 50 98 C 22 86 4 58 6 32 C 8 12 26 2 42 8 C 47 10 50 14 50 14 C 50 14 53 10 58 8 C 74 2 92 12 94 32 C 96 58 78 86 50 98 Z';

/** Real-looking rose petals tumbling in 3D, with depth of field. */
export const Petals: React.FC<{t: number; strength: number}> = ({t, strength}) =>
  strength <= 0.001 ? null : (
    <AbsoluteFill style={{opacity: strength, perspective: 1400}}>
      {PETALS.map((p, i) => {
        const y = wrap(p.y0 + p.fall * t, HEIGHT, 220);
        const x = p.x + Math.sin(t * 0.8 + p.ph) * p.sway;
        const rx = p.spinX * t + p.ph * 57;
        const ry = p.spinY * t + p.ph * 31;
        const rz = p.spinZ * t + p.ph * 90;
        const light = 0.75 + 0.35 * Math.cos((rx * Math.PI) / 180);
        // far petals soft, mid petals sharp, foreground petals very soft
        const blur = p.depth < 0.25 ? 2.5 : p.depth > 0.78 ? 4 + (p.depth - 0.78) * 30 : 0;
        const deep = p.hue > 0.45 ? ['#7d0b1e', '#c8243c', '#f07a8a'] : ['#8f1d3a', '#e0567a', '#ffc2cc'];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - p.size / 2,
              top: y - p.size / 2,
              width: p.size,
              height: p.size,
              transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
              filter: `blur(${blur}px) brightness(${light}) drop-shadow(0 6px 8px rgba(0,0,0,0.35))`,
              opacity: p.depth > 0.78 ? 0.85 : 0.95,
            }}
          >
            <svg viewBox="0 0 100 100" width={p.size} height={p.size}>
              <defs>
                <radialGradient id={`pg${i}`} cx="50%" cy="85%" r="95%">
                  <stop offset="0%" stopColor={deep[0]} />
                  <stop offset="45%" stopColor={deep[1]} />
                  <stop offset="100%" stopColor={deep[2]} />
                </radialGradient>
                <linearGradient id={`ps${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.35)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
                </linearGradient>
              </defs>
              <path d={petalD} fill={`url(#pg${i})`} />
              <path d={petalD} fill={`url(#ps${i})`} />
              <path d="M 50 92 C 48 70 49 40 50 18" stroke="rgba(255,220,225,0.25)" strokeWidth={1.2} fill="none" />
            </svg>
          </div>
        );
      })}
    </AbsoluteFill>
  );

/** Horizontal anamorphic lens flare that streaks across on the beat drop. */
export const AnamorphicFlare: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => {
  const k = (t - at) / 1.1;
  if (k < -0.3 || k > 1) return null;
  const a = Math.max(0, k < 0 ? 1 + k / 0.3 : 1 - k) ** 1.5;
  const x = WIDTH * (0.15 + 0.7 * Math.max(0, k));
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity: a}}>
      <div
        style={{
          position: 'absolute', left: -200, width: WIDTH + 400, top: y - 10, height: 20,
          background: 'linear-gradient(to right, rgba(120,170,255,0), rgba(255,210,160,0.9) 50%, rgba(120,170,255,0))',
          filter: 'blur(6px)',
        }}
      />
      <div
        style={{
          position: 'absolute', left: x - 260, top: y - 260, width: 520, height: 520, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,245,225,1) 0%, rgba(255,190,120,0.55) 18%, rgba(255,140,80,0) 60%)',
        }}
      />
    </AbsoluteFill>
  );
};
