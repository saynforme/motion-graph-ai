import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";

/** Synthesized SFX kit in public/sfx (regenerate: python3 scripts/make-sfx.py). No licensing issues. */
export const SFX_NAMES = ["whoosh", "pop", "tick", "kick", "shot", "net", "whistle", "impact", "freeze", "riser", "ding", "crowd"] as const;
export type SfxName = (typeof SFX_NAMES)[number];
/** at = seconds from the start of the video. */
export type SfxCue = { name: SfxName; at: number; volume?: number };

const BASE: Record<SfxName, number> = {
  whoosh: 0.55, pop: 0.45, tick: 0.5, kick: 0.8, shot: 0.9, net: 0.7,
  whistle: 0.3, impact: 0.75, freeze: 0.35, riser: 0.45, ding: 0.45, crowd: 0.55,
};

export const SfxTrack: React.FC<{ cues: SfxCue[]; gain?: number }> = ({ cues, gain = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {cues.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(c.at * fps))} layout="none">
          <Audio src={staticFile(`sfx/${c.name}.wav`)} volume={BASE[c.name] * (c.volume ?? 1) * gain} />
        </Sequence>
      ))}
    </>
  );
};
