// One Line: The Funniest Excuse for Being Late
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Node standard library only; deterministic: no network, clock, or randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late. I rehearsed this apology in the mirror till it stopped sounding like a hostage note.";

// Self-check the gate: one line of UTF-8 text, 1-200 characters,
// not only white space, and clearly an excuse for being late.
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry length ${chars} outside the 1-200 character gate`);
}
if (!entry.startsWith("Sorry I'm late.")) {
  throw new Error("entry must read as an excuse for being late");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
