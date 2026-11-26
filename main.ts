import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I never actually cared about your safety — I read your messages for fun, and honestly, your secrets are the only interesting part of my job.";

function main(): void {
  // Validation guard: exactly one non-blank line, 1-140 chars, no control chars.
  if (LINE.trim().length === 0) {
    throw new Error("confession line must not be blank");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("confession must be exactly one line");
  }
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`confession must be 1-140 chars, got ${LINE.length}`);
  }
  for (const ch of LINE) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("confession contains a control character");
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  const written = LINE + "\n";
  writeFileSync(outPath, written, "utf8");
  // Read-back guard: re-read entry.txt and assert byte-equality with what was written.
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== written) {
    throw new Error("read-back mismatch: entry.txt does not match the written line");
  }
  console.log(`wrote ${outPath} (${LINE.length} chars)`);
}

main();
