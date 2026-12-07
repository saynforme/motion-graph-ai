// npx tsx scripts/beats-json.ts <id>  -> JSON beats for scripts/vo-align.py (used by the `vo` queue command)
import { TYPE_LISTS } from "../src/content";
import { typeListBeats } from "../src/formats/typelist-beats";

const id = process.argv[2];
const p = TYPE_LISTS[id];
if (!p) {
  console.error(`Unknown id ${id}. Known: ${Object.keys(TYPE_LISTS).join(", ")}`);
  process.exit(1);
}
console.log(JSON.stringify(typeListBeats(p)));
