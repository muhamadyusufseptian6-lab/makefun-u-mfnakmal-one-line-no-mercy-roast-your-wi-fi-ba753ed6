// main.ts — One Line, No Mercy: Roast Your Wi-Fi
// Writes one 141-character roast of my own Wi-Fi to entry.txt.
// Deterministic: stdlib only, no randomness, no clock, fixed output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "My Wi-Fi only works in a two-square-foot corner by the fridge, so I pay full rent and live on a welcome mat — my bedroom is now just storage.";

// Gate guard: the entry must be 1–180 characters, one line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`entry must be 1–180 characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Resolve the output dir: MAKEFUN_OUTPUT_DIR first, then /output
// (the grading sandbox), then a local output/ dir for local runs.
function resolveOutputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return resolve(process.env.MAKEFUN_OUTPUT_DIR);
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return resolve("output");
  }
}

const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
