// Funky flat character as a poseable SVG rig (our own design; proportions inspired by the
// owner's reference: small faceless head, long body, chunky sneakers, white seam lines, no outlines).
// Local units: px at scale 1, origin = hip centre, y down. Poses are keyframed; every part follows its keyframe
// with a spring and its own delay, so the head and hair trail the body (secondary motion).
import React from "react";
import { ILLU } from "../brand/theme";
import { lerp, snap } from "./motion";

type P = [number, number];
export type Pose = {
  lean: number; // torso rotation, deg (+ = leans to screen right)
  hipY: number; // hip offset (breathing / bounce)
  head: number; // head tilt, deg (+ = looks down/right)
  handL: P; elbowL: P; handR: P; elbowR: P; // relative to the shoulders
  kneeL: P; ankleL: P; kneeR: P; ankleR: P; // relative to the hip sockets
  phone: number; // phone rotation, deg (phone sits between the hands; NaN-free: 0 = level)
  phoneOn: number; // 1 = holding the phone, 0 = hands free
  sweat: number; // 0..1 sweat drop
};

const SEAT_LEGS = { kneeL: [-16, -18] as P, ankleL: [-30, 205] as P, kneeR: [16, -18] as P, ankleR: [30, 205] as P };
export const POSES: Record<string, Pose> = {
  play: { lean: 3, hipY: 0, head: 16, elbowL: [-38, 112], handL: [6, 92], elbowR: [38, 112], handR: [-6, 92], ...SEAT_LEGS, phone: -4, phoneOn: 1, sweat: 0 },
  tense: { lean: 6, hipY: -6, head: 24, elbowL: [-30, 98], handL: [8, 70], elbowR: [30, 98], handR: [-8, 70], ...SEAT_LEGS, phone: -10, phoneOn: 1, sweat: 0.4 },
  flinch: { lean: -7, hipY: -14, head: -4, elbowL: [-46, 90], handL: [2, 52], elbowR: [46, 90], handR: [-2, 52], kneeL: [-22, -26], ankleL: [-44, 196], kneeR: [22, -26], ankleR: [44, 196], phone: 9, phoneOn: 1, sweat: 1 },
  hunch: { lean: 10, hipY: 4, head: 32, elbowL: [-26, 118], handL: [10, 108], elbowR: [26, 118], handR: [-10, 108], ...SEAT_LEGS, phone: -14, phoneOn: 1, sweat: 1 },
};

const STAND_LEGS = { kneeL: [-4, 170] as P, ankleL: [-10, 345] as P, kneeR: [4, 170] as P, ankleR: [10, 345] as P };
POSES.stand = { ...POSES.play, lean: 0, head: 12, ...STAND_LEGS };
POSES.rest = { lean: -4, hipY: 0, head: 6, elbowL: [-40, 120], handL: [-10, 210], elbowR: [40, 120], handR: [10, 210], ...SEAT_LEGS, phone: 0, phoneOn: 0, sweat: 0 };
POSES.lookUp = { ...POSES.rest, lean: -8, head: -18 };
POSES.putDown = { ...POSES.rest, lean: 8, head: 20, elbowR: [70, 90], handR: [150, 130] };
/** walk cycle pose (standing, phone in hand) at phase p (radians) */
export const walkPose = (p: number): Pose => {
  const s = Math.sin(p), c = Math.cos(p);
  return {
    ...POSES.stand, hipY: -Math.abs(c) * 10, lean: s * 2,
    kneeL: [-4 + s * 30, 168], ankleL: [-10 + s * 52, 345 - Math.max(0, s) * 26],
    kneeR: [4 - s * 30, 168], ankleR: [10 - s * 52, 345 - Math.max(0, -s) * 26],
  };
};

/** delays (frames) per part: body first, arms, head, hair last */
const DELAY = { body: 0, arms: 1, head: 3, hair: 5 } as const;

export type PoseKey = { at: number; pose: Pose };
const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const m = (x: number, y: number) => lerp(x, y, k);
  const mp = (x: P, y: P): P => [m(x[0], y[0]), m(x[1], y[1])];
  return {
    lean: m(a.lean, b.lean), hipY: m(a.hipY, b.hipY), head: m(a.head, b.head),
    handL: mp(a.handL, b.handL), elbowL: mp(a.elbowL, b.elbowL), handR: mp(a.handR, b.handR), elbowR: mp(a.elbowR, b.elbowR),
    kneeL: mp(a.kneeL, b.kneeL), ankleL: mp(a.ankleL, b.ankleL), kneeR: mp(a.kneeR, b.kneeR), ankleR: mp(a.ankleR, b.ankleR),
    phone: m(a.phone, b.phone), phoneOn: m(a.phoneOn, b.phoneOn), sweat: m(a.sweat, b.sweat),
  };
};
/** pose at a frame for one part delay: springs from each key to the next (overshoot included) */
export const poseAt = (keys: PoseKey[], frame: number, delay = 0): Pose => {
  let cur = keys[0].pose;
  for (let i = 1; i < keys.length; i++) {
    const k = snap(frame - delay, keys[i].at);
    if (frame - delay < keys[i].at) break;
    cur = mixPose(cur, keys[i].pose, k);
  }
  return cur;
};

const rot = ([x, y]: P, deg: number): P => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const pts = (...p: P[]) => p.map((q) => q.join(",")).join(" ");

const Sneaker: React.FC<{ at: P; flip?: boolean }> = ({ at: [x, y], flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
    <ellipse cx={0} cy={8} rx={82} ry={14} fill={ILLU.ink} opacity={0.35} />
    <rect x={-74} y={-30} width={148} height={38} rx={18} fill={ILLU.paper} />
    <rect x={-74} y={-8} width={148} height={16} rx={8} fill={ILLU.mist} />
    <path d="M-60,-28 Q-58,-92 0,-96 Q58,-92 60,-28 Z" fill={ILLU.primarySoft} />
    <path d="M-60,-28 Q-58,-92 0,-96 L-6,-28 Z" fill="#7A9EE8" />
    <path d="M-16,-70 L16,-70 M-16,-56 L16,-56" stroke={ILLU.paper} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Character rig. `keys` = pose keyframes (frames), `frame` = current frame. */
export type Look = { jacket?: string; shade?: string; hair?: string; shades?: boolean; crown?: number };
export const Character: React.FC<{ keys: PoseKey[]; frame: number; x: number; y: number; scale?: number; skin?: number; look?: Look }> = ({ keys, frame, x, y, scale = 1, skin = 0, look = {} }) => {
  const JK = look.jacket ?? ILLU.primary, JS = look.shade ?? ILLU.primaryDeep;
  const body = poseAt(keys, frame, DELAY.body);
  const arms = poseAt(keys, frame, DELAY.arms);
  const head = poseAt(keys, frame, DELAY.head);
  const hair = poseAt(keys, frame, DELAY.hair);
  const breathe = Math.sin(frame / 14) * 3;
  const SK = ILLU.skin[skin], SKS = ILLU.skinShade[skin];
  const hip: P = [0, body.hipY + breathe * 0.3];
  const neck = add(hip, rot([0, -235], body.lean));
  const shL = add(hip, rot([-62, -222], body.lean)), shR = add(hip, rot([62, -222], body.lean));
  const hipL = add(hip, [-46, 0]), hipR = add(hip, [46, 0]);
  const kneeL = add(hipL, body.kneeL), kneeR = add(hipR, body.kneeR);
  const ankL = add(hipL, body.ankleL), ankR = add(hipR, body.ankleR);
  const elL = add(shL, arms.elbowL), elR = add(shR, arms.elbowR);
  const haL = add(shL, arms.handL), haR = add(shR, arms.handR);
  const phoneC: P = [(haL[0] + haR[0]) / 2, (haL[1] + haR[1]) / 2 - 6];
  const headC = add(neck, rot([0, -62], body.lean + head.head * 0.4));
  const hairLag = (hair.head - head.head) * 1.4; // trails the head
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* legs: pants with a white seam, knees toward the lens when seated */}
      {([[hipL, kneeL, ankL, -1], [hipR, kneeR, ankR, 1]] as [P, P, P, number][]).map(([h, k, a, s], i) => (
        <g key={i}>
          <polyline points={pts(h, k, a)} fill="none" stroke="#151A33" strokeWidth={96} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={pts(add(k, [s * 12, 4]), add(a, [s * 14, -14]))} fill="none" stroke={ILLU.paper} strokeOpacity={0.85} strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
      <Sneaker at={add(ankL, [-8, 46])} />
      <Sneaker at={add(ankR, [8, 46])} flip />
      {/* torso: jacket, shade side, tee */}
      <g transform={`translate(${hip[0]},${hip[1]}) rotate(${body.lean})`}>
        <path d="M-88,10 L-72,-226 Q0,-246 72,-226 L88,10 Q0,26 -88,10 Z" fill={JK} />
        <path d="M-88,10 L-72,-226 Q-46,-236 -30,-238 L-22,16 Q-60,16 -88,10 Z" fill={JS} />
        <path d="M-24,-232 L24,-232 L30,16 L-30,16 Z" fill={ILLU.paper} />
        <path d="M-26,-226 L-32,12 M26,-226 L32,12" stroke={ILLU.paper} strokeOpacity={0.9} strokeWidth={4} />
      </g>
      {/* head + hair (hair lags the head) */}
      <g transform={`translate(${neck[0]},${neck[1]})`}>
        <rect x={-15} y={-26} width={30} height={34} rx={10} fill={SKS} />
      </g>
      <g transform={`translate(${headC[0]},${headC[1]}) rotate(${body.lean + head.head})`}>
        <ellipse cx={0} cy={0} rx={40} ry={48} fill={SK} />
        <g transform={`rotate(${hairLag})`}>
          <path d="M-46,22 Q-56,-40 -8,-58 Q44,-64 50,-14 L48,20 Q30,-8 -6,-6 Q-34,-4 -46,22 Z" fill={look.hair ?? ILLU.ink} />
          <path d="M-22,-46 Q-4,-56 14,-54" stroke={ILLU.primarySoft} strokeOpacity={0.6} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      </g>
      {(look.shades || (look.crown ?? 0) > 0.01) && (
        <g transform={`translate(${headC[0]},${headC[1]}) rotate(${body.lean + head.head})`}>
          {look.shades && (
            <g>
              <rect x={-44} y={-12} width={40} height={22} rx={8} fill={ILLU.ink} />
              <rect x={4} y={-12} width={40} height={22} rx={8} fill={ILLU.ink} />
              <rect x={-6} y={-6} width={12} height={6} fill={ILLU.ink} />
              <rect x={-36} y={-8} width={12} height={4} rx={2} fill={ILLU.paper} opacity={0.6} />
            </g>
          )}
          {(look.crown ?? 0) > 0.01 && (
            <g transform={`translate(0,${-70 - (1 - (look.crown ?? 0)) * 160})`} opacity={Math.min(1, (look.crown ?? 0) * 2)}>
              <path d="M-44,20 L-50,-26 L-22,-2 L0,-36 L22,-2 L50,-26 L44,20 Z" fill={ILLU.light} />
              <rect x={-44} y={14} width={88} height={12} rx={4} fill={ILLU.lightShade} />
            </g>
          )}
        </g>
      )}
      {/* sweat drop */}
      {head.sweat > 0.05 && (
        <path
          transform={`translate(${headC[0] + 56},${headC[1] - 40 + (1 - head.sweat) * 10}) scale(${head.sweat})`}
          d="M0,-22 Q14,0 0,8 Q-14,0 0,-22 Z" fill={ILLU.primarySoft}
        />
      )}
      {/* arms: sleeves to the elbow, forearm sleeve, skin hands */}
      {([[shL, elL, haL], [shR, elR, haR]] as P[][]).map(([s, e, h], i) => (
        <polyline key={i} points={pts(s, e, h)} fill="none" stroke={i ? JK : JS} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* phone (landscape) between the hands: the camera sees its BACK, the screen faces the player.
          Screen light spills up onto the face (green glow). */}
      {arms.phoneOn > 0.5 && (
        <>
          <ellipse cx={phoneC[0]} cy={phoneC[1] - 70} rx={70} ry={90} fill={ILLU.field} opacity={0.18 + 0.05 * Math.sin(frame / 4)} />
          <g transform={`translate(${phoneC[0]},${phoneC[1]}) rotate(${arms.phone})`}>
            <rect x={-74} y={-38} width={148} height={76} rx={14} fill="#1C1F2B" />
            <rect x={-74} y={-38} width={148} height={10} rx={5} fill={ILLU.field} opacity={0.55} />
            <rect x={-62} y={-26} width={40} height={40} rx={10} fill="#2A2F3F" />
            <circle cx={-50} cy={-14} r={7} fill="#0B0E16" stroke={ILLU.primarySoft} strokeOpacity={0.5} strokeWidth={2} />
            <circle cx={-34} cy={2} r={7} fill="#0B0E16" stroke={ILLU.primarySoft} strokeOpacity={0.5} strokeWidth={2} />
            <rect x={18} y={-8} width={16} height={16} rx={3} fill={ILLU.primary} transform="rotate(45 26 0)" />
          </g>
        </>
      )}
      {[haL, haR].map(([hx, hy], i) => (
        <ellipse key={i} cx={hx} cy={hy} rx={24} ry={28} fill={SK} />
      ))}
    </g>
  );
};
