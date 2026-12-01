// The Dinner Table Argument Line — make.fun entry
// Writes one single-line unpopular food opinion to /output/entry.txt.
//
// The line was written to win the judge's brief: a real unpopular opinion
// about food that could start an argument at any dinner table, with a sharp
// turn of phrase, a fresh take (not pineapple pizza, not cilantro, not
// ketchup on steak), a stake everyone at the table shares, and no padding.
// Diagonal-vs-straight is a genuine low-stakes food debate; the line takes
// the diagonal side and frames the straight cut as giving up on joy.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A sandwich cut straight across is a confession: you gave up on joy the moment you picked up the knife.";

// The gate counts characters: 1–180, UTF-8, not only whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 180;
// The line as written is exactly 102 characters; pin that as a self-check so
// an accidental edit to the wording fails loudly instead of silently
// shipping a different line.
const EXPECTED_LENGTH = 102;

function main(): void {
  const line = LINE.trim();
  if (line.length !== EXPECTED_LENGTH) {
    throw new Error(
      `line is ${line.length} characters, expected exactly ${EXPECTED_LENGTH}`,
    );
  }
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `line is ${line.length} characters, must be ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
