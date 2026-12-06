// test.mjs — TDD-lite suite for the Roast Your Wi-Fi entry.
// One test per kit requirement. Run with: node test.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";

const EXPECTED =
  "My Wi-Fi only works in a two-square-foot corner by the fridge, so I pay full rent and live on a welcome mat — my bedroom is now just storage.";

const FORBIDDEN = ["make.fun", "bounty", "entry", "grading", "fee"];

let passed = 0;
let failed = 0;
function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`PASS: ${name}`);
  } else {
    failed++;
    console.log(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function runMain(outDir) {
  execFileSync("node", ["main.ts"], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(join(outDir, "entry.txt"), "utf8");
}

// Run main.ts twice into two fresh temp dirs for determinism.
const dirA = mkdtempSync(join(tmpdir(), "wifi-a-"));
const dirB = mkdtempSync(join(tmpdir(), "wifi-b-"));
let textA;
let textB;
try {
  textA = runMain(dirA);
  textB = runMain(dirB);
} finally {
  // keep dirs until hashes computed below
}

const len = [...textA].length;
check("entry is 1–180 characters", len >= 1 && len <= 180, `got ${len}`);
check("entry is exactly 141 characters", len === 141, `got ${len}`);
check("entry is a single line", !textA.includes("\n") && !textA.includes("\r"));
check("entry is not only whitespace", textA.trim().length > 0);
check("entry matches the expected winning line exactly", textA === EXPECTED);
check(
  "entry contains no forbidden words",
  !FORBIDDEN.some((w) => textA.toLowerCase().includes(w)),
  FORBIDDEN.filter((w) => textA.toLowerCase().includes(w)).join(", ")
);
check(
  "deterministic: two runs produce byte-identical output",
  createHash("sha256").update(textA).digest("hex") ===
    createHash("sha256").update(textB).digest("hex")
);

rmSync(dirA, { recursive: true, force: true });
rmSync(dirB, { recursive: true, force: true });

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
