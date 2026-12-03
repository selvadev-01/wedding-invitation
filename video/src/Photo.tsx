import {AbsoluteFill, Img, staticFile} from 'remotion';
import {noise2D} from '@remotion/noise';
import {HEIGHT, PHOTO, WIDTH, type ShotMove} from './config';
import {ease, lerp} from './anim';

const GRADE = 'contrast(1.08) saturate(0.95) sepia(0.12) brightness(0.98)';

/**
 * The couple photo framed by a slow, eased camera move (progress 0..1),
 * with a tiny hand-held drift so it feels shot on a real camera.
 */
export const Photo: React.FC<{move: ShotMove; progress: number; t: number; seed: string; blur?: number}> = ({
  move,
  progress,
  t,
  seed,
  blur = 0,
}) => {
  const p = ease(progress);
  const cx = lerp(move.start.cx, move.end.cx, p);
  const cy = lerp(move.start.cy, move.end.cy, p);
  const zoom = lerp(move.start.zoom, move.end.zoom, p);

  const s = (HEIGHT * zoom) / PHOTO.height;
  const w = PHOTO.width * s;
  const h = PHOTO.height * s;
  const left = Math.min(0, Math.max(WIDTH - w, WIDTH / 2 - cx * s));
  const top = Math.min(0, Math.max(HEIGHT - h, HEIGHT / 2 - cy * s));

  // hand-held: slow organic sway, a few px + a fraction of a degree
  const dx = noise2D(seed + 'x', t * 0.35, 0) * 7;
  const dy = noise2D(seed + 'y', t * 0.35, 0) * 7;
  const rot = noise2D(seed + 'r', t * 0.25, 0) * 0.25;

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'black'}}>
      <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(1.02)`}}>
        <Img
          src={staticFile(PHOTO.file)}
          style={{
            position: 'absolute',
            left,
            top,
            width: w,
            height: h,
            filter: blur > 0.05 ? `${GRADE} blur(${blur}px)` : GRADE,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Heavily blurred, dark version of the photo used behind the opening titles. */
export const BlurredPhoto: React.FC<{brightness?: number}> = ({brightness = 0.28}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: 'black'}}>
    <Img
      src={staticFile(PHOTO.file)}
      style={{
        position: 'absolute',
        inset: -120,
        width: WIDTH + 240,
        height: HEIGHT + 240,
        objectFit: 'cover',
        filter: `blur(45px) brightness(${brightness}) sepia(0.2)`,
      }}
    />
  </AbsoluteFill>
);
