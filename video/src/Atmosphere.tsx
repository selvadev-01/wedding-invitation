import {AbsoluteFill, random} from 'remotion';
import {HEIGHT, WIDTH} from './config';
import {envelope, ease} from './anim';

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

/** Warm anamorphic light leaks that sweep across at each scene change. */
export const LightLeaks: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{mixBlendMode: 'screen'}}>
    <Leak x={WIDTH + 120} y={300 + 300 * Math.sin(t * 0.3)} r={700} a={0.18 + 0.06 * Math.sin(t * 0.9)} rgb="255,115,77" />
    <Leak x={-150 + 1400 * ease((t - 3.4) / 2)} y={520} r={650} a={0.45 * envelope(t, 3.3, 5.6, 0.6, 1.0)} rgb="255,140,64" />
    <Leak x={1200 - 1400 * ease((t - 9.9) / 1.6)} y={1300} r={700} a={0.4 * envelope(t, 9.8, 11.4, 0.5, 0.8)} rgb="255,153,89" />
    <Leak x={-100 + 1300 * ease((t - 15.7) / 1.6)} y={900} r={700} a={0.35 * envelope(t, 15.6, 17.2, 0.5, 0.8)} rgb="255,140,64" />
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
