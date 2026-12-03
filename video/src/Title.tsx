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
