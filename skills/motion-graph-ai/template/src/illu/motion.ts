// Motion helpers with the numbers from docs/motion-fundamentals.md (section D).
import { Easing, interpolate, spring } from "remotion";

export const FPS = 30;
/** graphic snap: spring with ~10 % overshoot */
export const SNAP = { damping: 13, stiffness: 200, mass: 1 } as const;
/** calm settle, no visible overshoot */
export const SETTLE = { damping: 200, stiffness: 120, mass: 1 } as const;
/** UI / text ease, cubic-bezier(0.65, 0, 0.35, 1) */
export const UI_EASE = Easing.bezier(0.65, 0, 0.35, 1);

export const snap = (frame: number, at: number, cfg: { damping: number; stiffness: number; mass?: number } = SNAP) =>
  spring({ frame: frame - at, fps: FPS, config: cfg });

export const ui = (frame: number, from: number, dur = 12) =>
  interpolate(frame, [from, from + dur], [0, 1], { easing: UI_EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** 0 → 1 with a small wind-up below 0 first (anticipation, 4 frames) */
export const withAnticipation = (frame: number, at: number, cfg = SNAP) => {
  const wind = interpolate(frame, [at - 4, at], [0, -0.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return frame < at ? wind : -0.06 * (1 - snap(frame, at, cfg)) + snap(frame, at, cfg);
};

/** squash & stretch on landing: returns [scaleX, scaleY] */
export const squash = (frame: number, landAt: number, amount = 0.14): [number, number] => {
  const k = frame < landAt ? 0 : Math.exp(-(frame - landAt) / 3) * Math.cos((frame - landAt) / 2.2);
  return [1 + amount * k, 1 - amount * k];
};

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
