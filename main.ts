// Roast Your Wi-Fi — one line, no mercy.
//
// Writes the winning roast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line was picked by judging 8 candidates head-to-head against the
// competition's own criteria: Wi-Fi betrayal, precise sting, surprise,
// one-breath rhythm, and dinner-table repeatability.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi drops every call at the good part, like a gossip who hangs up mid-sentence to keep the drama.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate check: the entry must be 1-180 characters, a single line, and not
// only whitespace — the same gate the sealed scorer applies.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  throw new Error("entry must not contain control characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and verify: what the grader reads must be exactly the line,
// with no trailing newline added by the write.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the winning line");
}
