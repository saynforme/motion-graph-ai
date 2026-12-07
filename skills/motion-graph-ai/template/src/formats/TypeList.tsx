// Format "N tipe X" (best performer on the first account that used this kit): hook -> one section per type
// (title card -> gag -> punchline on its spoken words) -> end card. Data-driven: src/content/*.ts.
// Timing comes from the VO (public/vo/<id>.timing.json written by scripts/vo-align.py); without VO each section
// gets a default length so storyboards work before the voice exists.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, staticFile, useCurrentFrame } from "remotion";
import { FONT, ILLU } from "../brand/theme";
import { loadFont } from "../brand/fonts";
import { SfxCue, SfxTrack } from "../sfx";
import { Character, Look, Pose, POSES, walkPose } from "../illu/Character";
import { CubeWipe } from "../illu/CubeWipe";
import { Bg, BigType, Dots, EndCard, H, Subtitle, Txt, W } from "../illu/kit";
import { clamp01, snap } from "../illu/motion";

loadFont();
const FPS = 30;
const TITLE = 1.6; // seconds of the title card in each type section

export type Gag = "run" | "spin" | "sleep" | "shades" | "point" | "crown";
export type TypeItem = {
  /** title card words, e.g. ["TUKANG", "PAUSE"] */
  name: string[];
  /** on-screen subtitle before / after the punchline (one *lime* word each, max 8 words) */
  text: string;
  then: string;
  /** spoken line of the whole section, and the spoken punchline (lets vo-align time `then`) */
  vo: string;
  thenVo: string;
  gag: Gag;
  /** big words on the punchline screen */
  punch: string[];
  cardBg: string;
  cardFg: string;
  punchBg: string;
  punchFg: string;
};
export type TypeListProps = {
  hook: { text: string; then: string; vo: string; thenVo: string; title: string[] };
  types: TypeItem[];
  cta: { headline: string; button: string; vo: string };
  /** filled by calculateMetadata from the VO timing file */
  timing?: { starts: number[]; thenAt: Array<number | null>; end: number; audio?: string };
  storyboard?: Array<{ at: number; label: string; text: string }>;
};

/** beats for scripts/vo-align.py, in section order */
export const typeListBeats = (p: TypeListProps) => [
  { vo: p.hook.vo, then_vo: p.hook.thenVo },
  ...p.types.map((t) => ({ vo: t.vo, then_vo: t.thenVo })),
  { vo: p.cta.vo, then_vo: null },
];

const DEFAULT_SECTION = 6;
export const calculateTypeList: CalculateMetadataFunction<TypeListProps> = async ({ props, compositionId }) => {
  const n = props.types.length + 2;
  let timing: NonNullable<TypeListProps["timing"]> = {
    starts: Array.from({ length: n }, (_, i) => i * DEFAULT_SECTION),
    thenAt: Array.from({ length: n }, (_, i) => (i < n - 1 ? DEFAULT_SECTION * 0.6 : null)),
    end: n * DEFAULT_SECTION - 1,
  };
  try {
    const res = await fetch(staticFile(`vo/${compositionId}.timing.json`));
    if (res.ok) {
      const t = await res.json();
      if (t.beats?.length === n)
        timing = { starts: t.beats.map((b: { start: number }) => b.start), thenAt: t.beats.map((b: { thenAt?: number }) => b.thenAt ?? null), end: t.end, audio: t.audio };
    }
  } catch {
    // no VO yet
  }
  const end = timing.end + 1;
  const storyboard = timing.starts.map((s, i) => {
    const e = i + 1 < timing.starts.length ? timing.starts[i + 1] : end;
    return { at: s + (e - s) * 0.75, label: `${i + 1}. @${s.toFixed(1)}s`, text: i === 0 ? props.hook.text : i <= props.types.length ? props.types[i - 1].then : props.cta.headline };
  });
  return { durationInFrames: Math.ceil(end * FPS), props: { ...props, timing, storyboard } };
};

// ------------------------------------------------------------------ gags (generic, recolour via brand tokens)
const OPP: Look = { jacket: ILLU.warm, shade: ILLU.warmShade };
const FREE: Pose = { ...POSES.stand, phoneOn: 0, head: 4, elbowL: [-40, 110], handL: [-14, 210], elbowR: [40, 110], handR: [14, 210] };
const POINT: Pose = { ...POSES.stand, phoneOn: 0, head: -12, lean: -4, elbowL: [-40, 110], handL: [-14, 200], elbowR: [80, 30], handR: [190, -20] };
const run = (p: number): Pose => {
  const s = Math.sin(p);
  return { ...walkPose(p), lean: 10, phoneOn: 0, sweat: 0.6, elbowL: [-56, 96], handL: [-20 + s * 46, 170 - s * 20], elbowR: [56, 96], handR: [20 - s * 46, 170 + s * 20] };
};
const svg = (c: React.ReactNode) => <svg width={W} height={H}>{c}</svg>;

const GagShot: React.FC<{ gag: Gag; t: number }> = ({ gag, t }) => {
  if (gag === "run")
    return svg(<>
      <Bg c={ILLU.paper} /><Dots c={ILLU.mist} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((-t * 40 + i * 260) % 1300 + 1300) % 1300 - 100} y={520 + i * 110} width={180} height={12} rx={6} fill={ILLU.mist} />)}
      <Character keys={[{ at: 0, pose: run(t * 0.9) }]} frame={t} x={540} y={700} scale={0.95} look={OPP} />
    </>);
  if (gag === "spin")
    return svg(<>
      <Bg c={ILLU.primaryDeep} />
      {[0, 1, 2].map((i) => <circle key={i} cx={540} cy={900} r={180 + i * 70} fill="none" stroke={ILLU.primarySoft} strokeWidth={8} strokeDasharray="30 30" transform={`rotate(${t * (6 + i * 3)} 540 900)`} opacity={0.6 - i * 0.15} />)}
      <Character keys={[{ at: 0, pose: { ...FREE, lean: Math.sin(t / 3) * 12, head: Math.sin(t / 3) * 20 } }]} frame={t} x={540} y={760} scale={0.9} look={OPP} />
    </>);
  if (gag === "sleep")
    return svg(<>
      <Bg c={ILLU.primary} />
      <rect x={250} y={1040} width={580} height={170} rx={50} fill={ILLU.primaryDeep} />
      <Character keys={[{ at: 0, pose: { ...POSES.rest, head: 40, lean: 10 } }]} frame={t} x={540} y={1060} scale={0.62} />
      {[0, 1, 2].map((i) => <Txt key={i} x={680 + i * 40} y={840 - i * 50 - ((t * 2 + i * 20) % 60)} s={40 + i * 10} c={ILLU.paper} o={0.7}>z</Txt>)}
    </>);
  if (gag === "shades")
    return svg(<>
      <Bg c={ILLU.ink} />
      {[-10, 10].map((d, i) => <g key={i} opacity={0.35} transform={`translate(${d + Math.sin(t) * 6},0)`}><Character keys={[{ at: 0, pose: FREE }]} frame={t} x={540} y={760} scale={0.95} look={{ ...OPP, jacket: i ? ILLU.primarySoft : ILLU.warm }} /></g>)}
      <Character keys={[{ at: 0, pose: FREE }]} frame={t} x={540} y={760} scale={0.95} look={{ ...OPP, shades: true }} />
    </>);
  if (gag === "crown")
    return svg(<>
      <Bg c={ILLU.paper} /><Dots c={ILLU.mist} />
      {[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2 + t / 20, k = snap(t, 18 + i * 2); return <path key={i} transform={`translate(${540 + Math.cos(a) * 300},${700 + Math.sin(a) * 220}) scale(${k})`} d="M0,-26 L7,-7 L26,0 L7,7 L0,26 L-7,7 L-26,0 L-7,-7 Z" fill={ILLU.light} />; })}
      <Character keys={[{ at: 0, pose: FREE }]} frame={t} x={540} y={820} scale={1.0} look={{ crown: snap(t, 6, { damping: 11, stiffness: 160 }) }} />
    </>);
  // point
  return svg(<>
    <Bg c={ILLU.paper} /><Dots c={ILLU.mist} />
    <g transform={`translate(0,${-Math.abs(Math.sin(t * 0.5)) * 14})`}><Character keys={[{ at: 0, pose: POINT }]} frame={t} x={440} y={820} scale={1.0} /></g>
    {[0, 1].map((i) => <Txt key={i} x={720 + i * 110} y={560 - i * 60 + Math.sin(t / 3 + i) * 10} s={90} c={ILLU.warm} o={snap(t, 4 + i * 4)}>HA</Txt>)}
  </>);
};

const Lineup: React.FC<{ t: number; n: number }> = ({ t, n }) => {
  const looks: Look[] = [OPP, { jacket: ILLU.paper, shade: ILLU.mist }, { jacket: ILLU.light, shade: ILLU.lightShade }, { ...OPP, shades: true }, { jacket: ILLU.primarySoft, shade: ILLU.primary }];
  const gap = 1000 / n;
  return svg(<>
    <Bg c={ILLU.ink} />
    {Array.from({ length: n }, (_, i) => {
      const k = snap(t, 4 + i * 6), x = 40 + gap * (i + 0.5);
      return (
        <g key={i} opacity={clamp01(k * 1.5)} transform={`translate(0,${(1 - k) * 120})`}>
          <Character keys={[{ at: 0, pose: FREE }]} frame={t + i * 7} x={x} y={820} scale={Math.min(0.6, 2.4 / n)} look={looks[i % looks.length]} skin={i % 3} />
          <circle cx={x} cy={560} r={42} fill={ILLU.paper} /><Txt x={x} y={578} s={50} c={ILLU.ink}>{i + 1}</Txt>
        </g>
      );
    })}
  </>);
};

// ------------------------------------------------------------------ composition
export const TypeList: React.FC<TypeListProps> = (p) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const tm = p.timing!;
  const nSec = tm.starts.length;
  const end = tm.end + 1;
  const secEnd = (i: number) => (i + 1 < nSec ? tm.starts[i + 1] : end);
  const sec = Math.max(0, tm.starts.findIndex((st, i) => s >= st && s < secEnd(i)));
  const st = tm.starts[sec], thenAt = tm.thenAt[sec] != null ? st + (tm.thenAt[sec] as number) : Infinity;
  const isHook = sec === 0, isCta = sec === nSec - 1;
  const ty = !isHook && !isCta ? p.types[sec - 1] : null;
  // shot inside the section
  let shotStart = st;
  let render: React.ReactNode = null;
  if (isHook) {
    if (s < thenAt) render = <Lineup t={f - Math.round(st * FPS)} n={p.types.length} />;
    else { shotStart = thenAt; render = svg(<><Bg c={ILLU.warm} /><BigType t={f - Math.round(thenAt * FPS)} words={p.hook.title} y={900} size={170} colors={[ILLU.ink]} /></>); }
  } else if (ty) {
    if (s < st + TITLE) render = svg(<><Bg c={ty.cardBg} /><g opacity={0.18}><Txt x={540} y={1140} s={760} c={ty.cardFg}>{sec}</Txt></g><BigType t={f - Math.round(st * FPS)} words={ty.name} y={820} size={150} colors={[ty.cardFg]} /></>);
    else if (s < thenAt) { shotStart = st + TITLE; render = <GagShot gag={ty.gag} t={f - Math.round(shotStart * FPS)} />; }
    else { shotStart = thenAt; render = svg(<><Bg c={ty.punchBg} /><BigType t={f - Math.round(thenAt * FPS)} words={ty.punch} y={820} size={170} colors={[ty.punchFg]} /></>); }
  }
  const wipes = tm.starts.slice(1).map((x) => Math.round(x * FPS));
  const cues: SfxCue[] = [
    ...tm.starts.map((x, i) => ({ name: (i === 0 ? "impact" : "whoosh") as SfxCue["name"], at: Math.max(0, x - (i ? 0.3 : 0)), volume: 0.6 })),
    ...tm.thenAt.flatMap((x, i) => (x == null ? [] : [{ name: "impact" as const, at: tm.starts[i] + x, volume: 0.7 }])),
  ];
  const copy = isHook ? p.hook : ty;
  return (
    <AbsoluteFill style={{ background: ILLU.ink, fontFamily: FONT }}>
      {isCta ? <EndCard t={f - Math.round(st * FPS)} headline={p.cta.headline} cta={p.cta.button} /> : render}
      {wipes.map((at, k) => <CubeWipe key={k} frame={f} at={at} />)}
      {copy && !isCta && <Subtitle text={s >= thenAt ? copy.then : copy.text} f={f} from={Math.round((s >= thenAt ? thenAt : st) * FPS) + 2} />}
      <SfxTrack cues={cues} gain={tm.audio ? 0.6 : 1} />
      {tm.audio && <Audio src={staticFile(tm.audio)} />}
    </AbsoluteFill>
  );
};
