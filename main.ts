// One Line: The Fridge at Midnight — make.fun entry.
// Writes one sentence (1–280 characters) to /output/entry.txt.
// Deterministic: no wall-clock time, no randomness, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At midnight I open the fridge and the shredded cheese is already staring at me like, 'u up?'";

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
