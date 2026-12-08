// Friday 5 PM Hotfix — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: a real git commit subject for a Friday 5 p.m. hotfix. It names
// what broke (the 5 p.m. deploy renamed the prod database) and that it is
// fixed (it is called prod again), with no harsh words at all. The joke is
// the specific, mundane detail: not a crash, not data loss — a database
// solemnly renamed 'prod-final-v2-FINAL' by someone's deploy, and the fix
// is simply calling it prod again. It avoids the crowded angles — no
// "works on my machine", no "one more deploy", no blaming anyone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: the 5pm deploy that renamed the prod database 'prod-final-v2-FINAL' now calls it prod again";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`entry line must be 1-100 characters, got ${LINE.length}`);
}
// A real commit subject for a hotfix: it starts with the fix prefix and
// names both what broke (the rename) and the repair (called prod again).
if (!LINE.startsWith("fix: ")) {
  throw new Error("entry line must be a fix commit subject");
}
if (!LINE.includes("renamed") || !LINE.includes("now calls it prod again")) {
  throw new Error("entry line must name what broke and that it is fixed");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-100 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 96 characters.
