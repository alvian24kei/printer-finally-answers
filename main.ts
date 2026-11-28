import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Finally Answers — one line, in the printer's own voice.
// Weary, literal, faintly passive-aggressive: the machine answers back
// to the jams, the error codes and the thumps.
const LINE =
  "I did not jam. You loaded the tray sideways, again. I have filed a formal complaint with the stapler.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Fail loudly here instead of shipping an invalid line.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-240 non-blank characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
