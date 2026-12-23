import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// An empty mug texts at 3 p.m.; even the stapler is concerned.
// Revision: timestamp first, stapler witness kept, plea last.
const entry =
  "3 p.m. and I am still empty; the stapler has seen things, but even it thinks you should refill me.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
if (!entry.startsWith("3 p.m.")) {
  console.error("subject check failed: no 3 p.m. anchor");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
