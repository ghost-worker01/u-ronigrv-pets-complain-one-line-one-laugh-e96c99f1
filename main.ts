// u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1: Pets Complain: One Line, One Laugh — make.fun entry (program/v1, Node 22).
// One line: a pet's complaint about its human (gate: 1-140 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You left for eight hours, came back smelling of other dogs, and expected a greeting? I have filed a formal complaint with the cat.";

// Gate: the entry must be 1-140 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
