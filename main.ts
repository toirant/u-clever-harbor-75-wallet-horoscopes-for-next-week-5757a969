import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wallet horoscope for next week — one line, at most 20 words,
// judged by a tired degen for the funniest line that still rings
// painfully true of a real crypto wallet's week.
const ENTRY =
  "Mercury retrograde in your portfolio: next week you check the chart at 3am and buy the top anyway.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

// Self-check the gate before writing: UTF-8 text, 1 to 140
// characters, not only whitespace, one line, at most 20 words.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, gate needs 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (words > 20) {
  throw new Error(`entry is ${words} words, limit is 20`);
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Read it back and confirm the file on disk is exactly the entry:
// no trailing newline, no extra bytes, still inside the gate.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry text");
}
console.log(`wrote entry.txt (${chars} chars, ${words} words)`);
