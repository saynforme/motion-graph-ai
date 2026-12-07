// Pure helper (no browser imports), so scripts/beats-json.ts can run it in Node.
import type { TypeListProps } from "./TypeList";

/** beats for scripts/vo-align.py, in section order: hook, each type, CTA */
export const typeListBeats = (p: TypeListProps) => [
  { vo: p.hook.vo, then_vo: p.hook.thenVo },
  ...p.types.map((t) => ({ vo: t.vo, then_vo: t.thenVo })),
  { vo: p.cta.vo, then_vo: null },
];
