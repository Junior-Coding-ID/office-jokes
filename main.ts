// One-Line Office Jokes — entry writer.
// Writes the final one-line joke verbatim to <output-dir>/entry.txt.
// Output dir comes from the OUTPUT_DIR environment variable, default /output.
// The text is exactly 111 characters / 113 UTF-8 bytes: it contains one
// em-dash (U+2014), written here as the \u2014 escape so the byte is exact.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  'My annual review called me "the glue holding the team together"\u2014flattering, until I remembered what glue costs.';

function main(): void {
  // `||` (not `??`) so an empty OUTPUT_DIR also falls back to /output.
  const outputDir = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), TEXT, "utf8");
}

main();
