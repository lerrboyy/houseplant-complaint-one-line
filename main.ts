// The Houseplant's Complaint, One Line
// Writes the plant's single text message to /output/entry.txt.
//
// The line: a week without water, and the plant watches the fern next door
// get misted twice — in front of it, on purpose. Jealousy, not begging:
// a dry, deadpan accusation from a neglected flatmate, ending on its
// strongest word. One plant, one complaint, one image.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "a week without water and the fern next door just got misted twice, in front of me, on purpose.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("line must be plain ASCII so char count equals byte count");
  }
  const words = wordCount(line);
  if (words > MAX_WORDS) {
    throw new Error(`line is ${words} words, over the ${MAX_WORDS} limit`);
  }
}

// Read the file back and prove the disk content is exactly the line:
// no trailing newline, no extra bytes, valid UTF-8 round trip.
function verifyWritten(line: string): void {
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== line) {
    throw new Error(
      `read-back mismatch: disk has ${back.length} chars, expected ${line.length}`,
    );
  }
  if (back.trim() !== back || back.length === 0) {
    throw new Error("written file is empty or padded with whitespace");
  }
}

// Clear the output directory's CONTENTS only — never remove the directory
// itself, it is a mount point for the grader (removing it throws EBUSY).
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const entry of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
}

validate(LINE);
writeFileSync(OUTPUT_FILE, LINE, "utf8");
verifyWritten(LINE);

console.log(`wrote ${OUTPUT_FILE}`);
console.log(`chars: ${LINE.length}, words: ${wordCount(LINE)}, bytes: ${Buffer.byteLength(LINE, "utf8")}`);
console.log("read-back verified: disk content is exactly the line");
console.log(LINE);
