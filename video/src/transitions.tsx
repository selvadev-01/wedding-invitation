// Custom love-theme transitions for <TransitionSeries> (@remotion/transitions).
// All are plain CSS/SVG so they render the same everywhere.
import {AbsoluteFill} from 'remotion';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import {HEIGHT, WIDTH} from './config';

type P = Record<string, never>;
type Props = TransitionPresentationComponentProps<P>;
const make = (component: React.FC<Props>): TransitionPresentation<P> => ({component, props: {}});
const bell = (p: number) => Math.sin(Math.PI * Math.min(Math.max(p, 0), 1));

// ---------- heart shape ----------
const HEART: [number, number][][] = [
  [[0.5, 0.95]],
  [[0.2, 0.72], [0, 0.52], [0, 0.3]],
  [[0, 0.12], [0.14, 0], [0.29, 0]],
  [[0.39, 0], [0.46, 0.06], [0.5, 0.15]],
  [[0.54, 0.06], [0.61, 0], [0.71, 0]],
  [[0.86, 0], [1, 0.12], [1, 0.3]],
  [[1, 0.52], [0.8, 0.72], [0.5, 0.95]],
];
export const heartPath = (cx: number, cy: number, size: number) => {
  const pt = ([u, v]: [number, number]) => `${(cx - size / 2 + u * size).toFixed(1)} ${(cy - size * 0.48 + v * size).toFixed(1)}`;
  return HEART.map((seg, i) => (i === 0 ? `M ${pt(seg[0])}` : `C ${seg.map(pt).join(', ')}`)).join(' ') + ' Z';
};

/** The new scene opens up through a growing, glowing heart. */
const HeartIris: React.FC<Props> = ({children, presentationDirection, presentationProgress: p}) => {
  if (presentationDirection === 'exiting') {
    return <AbsoluteFill style={{transform: `scale(${1 + 0.06 * p})`, filter: `brightness(${1 - 0.5 * p})`}}>{children}</AbsoluteFill>;
  }
  const size = 40 + Math.pow(p, 2.2) * 5200;
  const cy = HEIGHT * 0.45;
  const d = heartPath(WIDTH / 2, cy, size);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: `path('${d}')`}}>{children}</AbsoluteFill>
      <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: 1 - p}}>
        <defs>
          <filter id="heartGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <path d={d} fill="none" stroke="rgb(255,196,140)" strokeWidth={22} filter="url(#heartGlow)" />
        <path d={d} fill="none" stroke="rgb(255,232,200)" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
export const heartIris = () => make(HeartIris);

/** Fast camera whip with horizontal motion blur and a flash of warm light. */
const WhipPan: React.FC<Props> = ({children, presentationDirection, presentationProgress: p}) => {
  const id = `whip-${presentationDirection}`;
  const blur = bell(p) * 70;
  const x = presentationDirection === 'exiting' ? -p * WIDTH * 0.9 : (1 - p) * WIDTH * 0.9;
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id={id} x="-20%" y="0" width="140%" height="100%">
          <feGaussianBlur stdDeviation={`${blur.toFixed(1)} 0`} />
        </filter>
      </svg>
      <AbsoluteFill style={{transform: `translateX(${x}px)`, filter: blur > 0.5 ? `url(#${id})` : undefined}}>{children}</AbsoluteFill>
      {presentationDirection === 'entering' && (
        <AbsoluteFill style={{background: 'rgb(255,226,190)', mixBlendMode: 'screen', opacity: bell(p) * 0.45}} />
      )}
    </AbsoluteFill>
  );
};
export const whipPan = () => make(WhipPan);

/** Lens focus pulls off one subject and onto the next. */
const RackFocus: React.FC<Props> = ({children, presentationDirection, presentationProgress: p}) =>
  presentationDirection === 'exiting' ? (
    <AbsoluteFill style={{filter: `blur(${p * 26}px)`}}>{children}</AbsoluteFill>
  ) : (
    <AbsoluteFill style={{opacity: Math.min(1, p * 1.6), filter: `blur(${(1 - p) * 26}px)`, transform: `scale(${1.05 - 0.05 * p})`}}>
      {children}
    </AbsoluteFill>
  );
export const rackFocus = () => make(RackFocus);

/** Push through the frame into the next shot. */
const ZoomThrough: React.FC<Props> = ({children, presentationDirection, presentationProgress: p}) =>
  presentationDirection === 'exiting' ? (
    <AbsoluteFill style={{transform: `scale(${1 + 0.45 * p})`, filter: `blur(${p * 18}px)`, opacity: 1 - p * 0.6}}>{children}</AbsoluteFill>
  ) : (
    <AbsoluteFill style={{transform: `scale(${1.3 - 0.3 * p})`, filter: `blur(${(1 - p) * 16}px)`, opacity: p}}>{children}</AbsoluteFill>
  );
export const zoomThrough = () => make(ZoomThrough);

/** The picture blooms into warm light and settles on the next one. */
const Bloom: React.FC<Props> = ({children, presentationDirection, presentationProgress: p}) =>
  presentationDirection === 'exiting' ? (
    <AbsoluteFill style={{filter: `brightness(${1 + 1.4 * p}) blur(${p * 6}px)`}}>{children}</AbsoluteFill>
  ) : (
    <AbsoluteFill style={{opacity: p, filter: `brightness(${2.4 - 1.4 * p}) blur(${(1 - p) * 6}px)`}}>{children}</AbsoluteFill>
  );
export const bloom = () => make(Bloom);

/** Soft dreamy dissolve: the new shot drifts in out of focus. */
const DreamyDissolve: React.FC<Props> = ({children, presentationDirection, presentationProgress: p}) =>
  presentationDirection === 'exiting' ? (
    <AbsoluteFill style={{filter: `blur(${p * 8}px)`}}>{children}</AbsoluteFill>
  ) : (
    <AbsoluteFill style={{opacity: p, filter: `blur(${(1 - p) * 12}px)`, transform: `scale(${1.07 - 0.07 * p})`}}>{children}</AbsoluteFill>
  );
export const dreamyDissolve = () => make(DreamyDissolve);
