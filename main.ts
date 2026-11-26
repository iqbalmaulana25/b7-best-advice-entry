// The Best Advice I Ever Got
// One sentence (1..200 characters) about the best advice the writer
// ever received, written to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Grandmother's rule, carried for forty years: kindness that only
// appears for an audience is a performance, not a character — so I
// still judge a person by how they treat the ones who cannot answer back.
const line =
  "My grandmother said a man who is kind only when someone is watching is just rehearsing — forty years on, I still judge a person by how they treat the ones who cannot answer back.";

// The gate counts the file at 1..200 characters including the newline.
if (line.includes("\n") || line.trim().length === 0 || line.length + 1 > 200) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
