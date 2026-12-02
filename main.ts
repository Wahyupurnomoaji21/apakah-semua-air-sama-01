// Apakah semua air sama? — one line, Bahasa Indonesia, <=140 chars.
// Answer: no — the same water is priced differently by where it comes
// from: sold in a bottle, free from the sky, priceless from your eyes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Tidak — kalau semua air sama, kenapa air mineral dijual, air hujan gratis, dan air mata tak ternilai?";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 chars, got ${chars.length}`);
  }
  if (ENTRY.trim().length === 0) throw new Error("entry must not be blank");
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
