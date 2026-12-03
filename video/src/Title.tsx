import {COLORS, WIDTH} from './config';

type LineProps = {
  y: number; // vertical centre in px
  font: string;
  size: number;
  color?: string;
  italic?: boolean;
  weight?: number;
  tracking?: number; // letter spacing in px
  children: React.ReactNode;
};

/** One centred line of text with a soft warm glow and shadow. */
export const Line: React.FC<LineProps> = ({y, font, size, color = COLORS.cream, italic, weight = 500, tracking = 0, children}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      width: WIDTH,
      top: y,
      transform: 'translateY(-50%)',
      textAlign: 'center',
      fontFamily: `'${font}'`,
      fontSize: size,
      fontStyle: italic ? 'italic' : 'normal',
      fontWeight: weight,
      letterSpacing: tracking,
      paddingLeft: tracking, // keep tracked text optically centred
      color,
      lineHeight: 1.1,
      whiteSpace: 'nowrap',
      textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 0 28px rgba(255,190,115,0.35)',
    }}
  >
    {children}
  </div>
);

/** A group of lines that fades in while rising a little. */
export const Reveal: React.FC<{opacity: number; rise: number; children: React.ReactNode}> = ({opacity, rise, children}) =>
  opacity <= 0.001 ? null : (
    <div style={{position: 'absolute', inset: 0, opacity, transform: `translateY(${rise}px)`}}>{children}</div>
  );

/** Thin gold divider with a small ring in the middle. */
export const Rule: React.FC<{y: number; half: number; opacity: number}> = ({y, half, opacity}) => (
  <div style={{position: 'absolute', inset: 0, opacity}}>
    <div style={{position: 'absolute', left: WIDTH / 2 - half, top: y - 1, width: half * 2, height: 2, background: COLORS.gold, opacity: 0.8}} />
    <div
      style={{
        position: 'absolute', left: WIDTH / 2 - 7, top: y - 7, width: 14, height: 14,
        borderRadius: '50%', border: `2px solid ${COLORS.gold}`, background: 'black',
      }}
    />
  </div>
);

const clamp = (x: number) => Math.min(Math.max(x, 0), 1);
const easeOut3 = (x: number) => 1 - (1 - clamp(x)) ** 3;

type Typo = {font: string; size: number; color?: string; italic?: boolean; weight?: number; tracking?: number};

/** Words appear one after another, coming into focus. `t` and `at` are seconds. */
export const WordReveal: React.FC<Typo & {text: string; y: number; t: number; at: number; out?: number; stagger?: number}> = ({
  text, y, t, at, out, stagger = 0.16, font, size, color = COLORS.cream, italic, weight = 500, tracking = 0,
}) => {
  const fadeOut = out === undefined ? 1 : 1 - clamp((t - out) / 0.6);
  if (t < at || fadeOut <= 0) return null;
  const words = text.split(' ');
  return (
    <div
      style={{
        position: 'absolute', left: 60, width: WIDTH - 120, top: y, transform: 'translateY(-50%)',
        textAlign: 'center', fontFamily: `'${font}'`, fontSize: size, fontStyle: italic ? 'italic' : 'normal',
        fontWeight: weight, letterSpacing: tracking, color, lineHeight: 1.15, opacity: fadeOut,
        textShadow: '0 2px 10px rgba(0,0,0,0.65), 0 0 30px rgba(255,180,120,0.35)',
      }}
    >
      {words.map((w, i) => {
        const k = easeOut3((t - at - i * stagger) / 0.9);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block', marginRight: '0.28em', opacity: k,
              filter: k < 0.99 ? `blur(${(1 - k) * 10}px)` : undefined,
              transform: `translateY(${(1 - k) * 24}px)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Script lettering that is "written" left to right, with a gold shimmer passing over it. */
export const ScriptReveal: React.FC<{text: string; y: number; size: number; t: number; at: number; dur?: number; out?: number}> = ({
  text, y, size, t, at, dur = 1.4, out,
}) => {
  const k = clamp((t - at) / dur);
  const fadeOut = out === undefined ? 1 : 1 - clamp((t - out) / 0.6);
  if (k <= 0 || fadeOut <= 0) return null;
  const edge = -20 + k * 140; // mask edge in %
  const shine = ((t - at) * 45) % 260 - 80; // shimmer position in %
  return (
    <div
      style={{
        position: 'absolute', left: 0, width: WIDTH, top: y, transform: 'translateY(-50%)', textAlign: 'center',
        opacity: fadeOut, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.6)) drop-shadow(0 0 22px rgba(255,190,120,0.35))',
      }}
    >
      <span
        style={{
          display: 'inline-block', padding: '0 40px', fontFamily: "'Great Vibes'", fontSize: size, lineHeight: 1.2,
          backgroundImage: `linear-gradient(100deg, ${COLORS.goldDeep} 0%, ${COLORS.gold} ${shine - 12}%, rgb(255,248,230) ${shine}%, ${COLORS.gold} ${shine + 12}%, ${COLORS.goldDeep} 100%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
          WebkitMaskImage: `linear-gradient(to right, black ${edge - 18}%, transparent ${edge}%)`,
          maskImage: `linear-gradient(to right, black ${edge - 18}%, transparent ${edge}%)`,
        }}
      >
        {text}
      </span>
    </div>
  );
};

/** Frosted glass card. */
export const GlassCard: React.FC<{x: number; y: number; w: number; h: number; opacity: number; children: React.ReactNode}> = ({
  x, y, w, h, opacity, children,
}) => (
  <div style={{position: 'absolute', inset: 0, opacity}}>
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 36,
        background: 'linear-gradient(160deg, rgba(255,240,220,0.16), rgba(40,20,10,0.35))',
        border: '1.5px solid rgba(236,205,150,0.55)', backdropFilter: 'blur(18px) saturate(1.1)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25)',
      }}
    />
    {children}
  </div>
);
