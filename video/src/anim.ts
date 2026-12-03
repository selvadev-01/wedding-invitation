// Small easing helpers shared by the scenes (time in seconds).
export const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
export const ease = (x: number) => {
  const v = clamp01(x);
  return v * v * (3 - 2 * v);
};
export const easeOut = (x: number) => 1 - (1 - clamp01(x)) ** 3;

/** 0..1 envelope: fades in from `a` over `fin`, fades out ending at `b` over `fout`. */
export const envelope = (t: number, a: number, b: number, fin = 0.8, fout = 0.8) =>
  ease((t - a) / fin) * (1 - ease((t - (b - fout)) / fout));

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
