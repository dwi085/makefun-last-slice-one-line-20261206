// Last Slice, One Line — make.fun bounty u-adzinsyariif-last-slice-one-line-12be72c5
// Writes one line, in the voice of the last slice of pizza nobody took,
// to /output/entry.txt. Deterministic, no network, exit 0.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "They said they were 'saving the best for last' \u2014 I'm the slice with the olive nobody ordered, still in the box at 2 a.m.";

// Gate guard: the sealed scorer requires 1-140 UTF-8 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-140 gate`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
