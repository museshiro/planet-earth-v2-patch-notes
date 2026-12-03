// Planet Earth v2.0 Patch Notes — entry program.
// Writes the single sharpest patch-note line to /output/entry.txt.
// The grader sandbox mounts /output and keeps / read-only, so this
// program never deletes the output directory and wraps the relative
// fallback write in try/catch.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fixed: mosquitoes must now sign in before biting; anonymous feeding has been revoked.";

// The gate requires UTF-8 text of 1 to 180 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 180 || !LINE.trim()) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Fallback for local runs where /output is unavailable: a relative
// write must never stop the program, so it is guarded.
try {
  writeFileSync("entry.txt", LINE, "utf8");
} catch {
  // /output already holds the entry; the relative copy is optional.
}
