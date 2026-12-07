// Signature transition: an isometric cube (swap for your brand shape) spins in from the centre, fills the frame, then its three faces
// fly apart to reveal the next shot. `at` = frame where the frame is fully covered (cut point).
import React from "react";
import { interpolate, Easing } from "remotion";
import { ILLU } from "../brand/theme";

export const WIPE_IN = 9; // frames before the cut
export const WIPE_OUT = 10; // frames after the cut

export const CubeWipe: React.FC<{ frame: number; at: number; w?: number; h?: number }> = ({ frame, at, w = 1080, h = 1920 }) => {
  if (frame < at - WIPE_IN || frame > at + WIPE_OUT) return null;
  const cx = w / 2, cy = h / 2;
  const grow = interpolate(frame, [at - WIPE_IN, at], [0.02, 1], { easing: Easing.in(Easing.cubic), extrapolateRight: "clamp" });
  const spin = interpolate(frame, [at - WIPE_IN, at], [-60, 0], { extrapolateRight: "clamp" });
  const out = interpolate(frame, [at, at + WIPE_OUT], [0, 1], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp" });
  const R = 1500 * grow; // big enough to cover 1080x1920 at full size
  const c30 = Math.cos(Math.PI / 6), s30 = 0.5;
  const top = `0,${-R} ${R * c30},${-R * s30} 0,0 ${-R * c30},${-R * s30}`;
  const left = `${-R * c30},${-R * s30} 0,0 0,${R} ${-R * c30},${R * s30}`;
  const right = `${R * c30},${-R * s30} ${R * c30},${R * s30} 0,${R} 0,0`;
  const fly = out * 1400;
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${cx},${cy}) rotate(${spin})`}>
        <polygon points={top} fill={ILLU.primarySoft} transform={`translate(0,${-fly})`} />
        <polygon points={left} fill={ILLU.primary} transform={`translate(${-fly * 0.9},${fly * 0.5})`} />
        <polygon points={right} fill={ILLU.primaryDeep} transform={`translate(${fly * 0.9},${fly * 0.5})`} />
      </g>
    </svg>
  );
};
