// Hot Take — make.fun mini bounty u-pucuys-hot-take-adf310bb
// Writes one unhedged, controversial-but-true sentence about AI coding
// agents to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "The real product of an AI coding agent isn't code, it's the illusion that you understood what it just wrote.";

// The gate only accepts 1-199 characters of non-whitespace UTF-8 text, so
// refuse loudly rather than shipping an entry the scorer would score 0.
const text = TAKE.trim();
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry is ${text.length} characters, must be 1-199`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
