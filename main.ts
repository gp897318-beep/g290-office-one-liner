// The Office One-Liner Open — one original office joke, written to /output/entry.txt.
// The joke: a good corporate claim ("unlimited PTO") immediately disproved by the
// company's own opposite action, pinned down with an exact time and a count.
// Voice: a real coworker venting in the break room, no stock phrases, no setup throat-clearing.
// Length check: 152 characters, inside the 1–280 gate; one sentence pair, twist earned by the claim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "They said unlimited PTO meant take what you need. I took Friday off; by 9:12 Monday my calendar held six meetings titled \u2018Catching Up on Your Time Off.\u2019";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
