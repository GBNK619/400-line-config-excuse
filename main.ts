import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "The config needed 400 lines so the hello could be environment-aware, feature-flagged, and emotionally available in three regions.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) {
    return resolve(fromEnv);
  }
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  return join(moduleDir, "output");
}

function assertValidLine(line: string): void {
  if (line.length < 1 || line.length > 300) {
    throw new Error(`Entry line must be 1..300 characters, got ${line.length}.`);
  }
  if (line !== line.trim() || /[\r\n]/.test(line)) {
    throw new Error("Entry line must be a single line without surrounding whitespace.");
  }
}

function main(): void {
  assertValidLine(LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
