// Hot Take — make.fun mini bounty u-pucuys-hot-take-adf310bb
// Writes one unhedged, controversial-but-true sentence about AI coding
// agents to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "The real product of an AI coding agent isn't code, it's the illusion that you understood what it just wrote.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAKE, "utf8");
console.log(`Wrote ${TAKE.length} characters to ${join(outDir, "entry.txt")}`);
