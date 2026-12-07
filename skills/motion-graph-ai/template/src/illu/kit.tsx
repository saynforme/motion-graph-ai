// Shared 2D illustration pieces (docs/motion-fundamentals.md): backgrounds, kinetic type, pills, subtitle, end card.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT, ILLU } from "../brand/theme";
import { Highlighted, Logo } from "../brand/ui";
import { clamp01, snap, ui } from "./motion";

export const W = 1080, H = 1920;

export const Bg: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
export const Dots: React.FC<{ c: string }> = ({ c }) => (
  <>{Array.from({ length: 12 * 20 }, (_, i) => <circle key={i} cx={(i % 12) * 96 + 30} cy={Math.floor(i / 12) * 96 + 30} r={3} fill={c} />)}</>
);
export const Txt: React.FC<{ x: number; y: number; s: number; c: string; children: React.ReactNode; w?: number; a?: "start" | "middle" | "end"; o?: number }> = ({ x, y, s, c, children, w = 900, a = "middle", o = 1 }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontFamily={FONT} fontWeight={w} textAnchor={a} opacity={o}>{children}</text>
);
/** big kinetic type: words drop in with a 3-frame stagger and a snap */
export const BigType: React.FC<{ t: number; words: string[]; y: number; size: number; colors: string[]; delay?: number }> = ({ t, words, y, size, colors, delay = 2 }) => (
  <>
    {words.map((wd, i) => {
      const k = snap(t, delay + i * 3);
      return (
        <g key={i} transform={`translate(540,${y + i * size * 1.02 + (1 - k) * 80}) scale(${0.6 + 0.4 * k})`} opacity={clamp01(k * 1.4)}>
          <Txt x={0} y={0} s={size} c={colors[i % colors.length]}>{wd}</Txt>
        </g>
      );
    })}
  </>
);
export const Pill: React.FC<{ x: number; y: number; text: string; bg: string; fg: string; k: number; s?: number }> = ({ x, y, text, bg, fg, k, s = 36 }) => {
  const w = text.length * s * 0.56 + 60;
  return (
    <g transform={`translate(${x},${y}) scale(${Math.max(0.001, k)})`} opacity={clamp01(k)}>
      <rect x={-w / 2} y={-s * 1.1} width={w} height={s * 2.1} rx={s * 1.05} fill={bg} />
      <Txt x={0} y={s * 0.36} s={s} c={fg}>{text}</Txt>
    </g>
  );
};

/** bottom subtitle (visual-principles: font 42, bottom edge at y 1440) */
export const Subtitle: React.FC<{ text: string; f: number; from: number }> = ({ text, f, from }) => {
  const k = snap(f, from, { damping: 200, stiffness: 160 });
  return (
    <div style={{ position: "absolute", bottom: 480, left: 150, right: 150, display: "flex", justifyContent: "center" }}>
      <div style={{ maxWidth: 780, padding: "18px 32px", borderRadius: 30, background: "rgba(11,16,36,0.88)", textAlign: "center", color: ILLU.paper, fontSize: 42, fontWeight: 800, lineHeight: 1.25, fontFamily: FONT, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
        <Highlighted text={text} color={ILLU.focus} />
      </div>
    </div>
  );
};

/** end card: small logo top-centre, headline + CTA pill centred */
export const EndCard: React.FC<{ t: number; headline: string; cta: string }> = ({ t, headline, cta }) => (
  <AbsoluteFill style={{ background: ILLU.primary, alignItems: "center", justifyContent: "center", padding: "0 150px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: ui(t, 4) }}><Logo width={190} /></div>
    <div style={{ fontSize: 80, fontWeight: 900, color: ILLU.paper, lineHeight: 1.12, transform: `scale(${0.8 + 0.2 * snap(t, 6)})` }}>
      <Highlighted text={headline} color={ILLU.focus} />
    </div>
    <div style={{ marginTop: 56, background: ILLU.paper, color: ILLU.ink, fontSize: 40, fontWeight: 900, padding: "26px 56px", borderRadius: 999, transform: `scale(${snap(t, 18)})` }}>{cta}</div>
  </AbsoluteFill>
);
