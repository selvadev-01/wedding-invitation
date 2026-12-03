import {AbsoluteFill, Img, staticFile} from 'remotion';
import {HEIGHT, PHOTO, WIDTH} from './config';
import {ease, lerp} from './anim';

export type Cam = {cx: number; cy: number; zoom: number};
export type Shot = {from: number; to: number; start: Cam; end: Cam};

/** The couple photo framed by a slow, eased camera move. */
export const Photo: React.FC<{shot: Shot; t: number; opacity?: number}> = ({shot, t, opacity = 1}) => {
  const p = ease((t - shot.from) / (shot.to - shot.from));
  const cx = lerp(shot.start.cx, shot.end.cx, p);
  const cy = lerp(shot.start.cy, shot.end.cy, p);
  const zoom = lerp(shot.start.zoom, shot.end.zoom, p);

  const s = (HEIGHT * zoom) / PHOTO.height;
  const w = PHOTO.width * s;
  const h = PHOTO.height * s;
  const left = Math.min(0, Math.max(WIDTH - w, WIDTH / 2 - cx * s));
  const top = Math.min(0, Math.max(HEIGHT - h, HEIGHT / 2 - cy * s));

  return (
    <AbsoluteFill style={{opacity}}>
      <Img
        src={staticFile(PHOTO.file)}
        style={{
          position: 'absolute',
          left,
          top,
          width: w,
          height: h,
          // warm cinematic grade
          filter: 'contrast(1.08) saturate(0.93) sepia(0.12) brightness(0.98)',
        }}
      />
    </AbsoluteFill>
  );
};

/** Heavily blurred, dark version of the photo used behind the opening titles. */
export const BlurredPhoto: React.FC<{opacity?: number}> = ({opacity = 1}) => (
  <AbsoluteFill style={{opacity, overflow: 'hidden'}}>
    <Img
      src={staticFile(PHOTO.file)}
      style={{
        position: 'absolute',
        inset: -120,
        width: WIDTH + 240,
        height: HEIGHT + 240,
        objectFit: 'cover',
        filter: 'blur(40px) brightness(0.32) sepia(0.15)',
      }}
    />
  </AbsoluteFill>
);
