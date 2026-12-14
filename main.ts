// The unsent line: a calendar invite turned into evidence.
// Gary's "quick sync" ran long enough to earn its own cover page,
// so the resignation letter simply attaches the exhibit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Gary, I printed your 4:58 p.m. 'quick sync' invite — 91 minutes, 14 attendees, zero decisions — and use it as my resignation letter's cover page.";

// Guardrails from the brief: exactly one line, 1-200 characters.
// Fourteen people watched ninety-one minutes produce nothing;
// the printout says it so the sender never has to.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
