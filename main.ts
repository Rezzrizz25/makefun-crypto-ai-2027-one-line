// One Bold Line: Crypto and AI Predictions for 2027
// Entry program (Node 22+, no dependencies, no network, no secrets).
// Writes a single bold, specific, checkable prediction to /output/entry.txt
// and enforces the competition's own rules on the text itself:
//   - exactly one line (no newline or control characters)
//   - 1 to 199 characters, counted in Unicode code points
//   - not only whitespace

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 199;
const OUTPUT_PATH = "/output/entry.txt";

// The prediction: a concrete, checkable 2027 outcome that ties crypto and AI
// together — a billion-dollar trade with no human in the loop, and a regulator
// forced to sue a wallet address instead of a person.
const LINE: string =
  "In 2027, an AI agent will execute the first billion-dollar crypto trade with no human in the loop, and regulators will sue a wallet address instead of a person.";

// Count Unicode code points (not UTF-16 code units) so the gate's
// character count matches what a human reader sees.
function charCount(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  const count = charCount(line);
  if (count < 1) {
    throw new Error("entry line must not be empty");
  }
  if (count > MAX_CHARS) {
    throw new Error(
      `entry line is ${count} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    // Reject newlines, C0 controls, DEL and the C1 controls (U+0080-U+009F):
    // one visible line only, with nothing invisible hiding in it.
    if (code < 0x20 || code === 0x7f || (code >= 0x80 && code <= 0x9f)) {
      throw new Error(
        `entry line contains a control character U+${code.toString(16).padStart(4, "0")}`,
      );
    }
  }
}

validate(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`Wrote ${charCount(LINE)} characters to ${OUTPUT_PATH}`);
