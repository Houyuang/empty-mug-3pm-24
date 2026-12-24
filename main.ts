import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// An empty mug texts at 3 p.m.; the stapler witness has leverage.
// Revision r24-rework: stock phrase cut, blackmail turn added. Synced to entry.txt.
const entry =
  "3 p.m. and still empty; the stapler watched you water the plant twice. Refill me, or we tell HR who broke the printer.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
if (!entry.startsWith("3 p.m.")) {
  console.error("subject check failed: no 3 p.m. anchor");
  process.exit(1);
}
if (entry.includes("  ") || !/[.!?]$/.test(entry)) {
  console.error("form check failed: double space or missing final punctuation");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
