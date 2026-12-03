import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Final Boss — one original name for a video game's final boss.
// "The Hollow Choir": three words, spoken aloud it carries weight and
// menace — a choir implies a multitude, hollow implies something missing
// inside it. Memorable, fits a last encounter, and is not a blend of
// familiar fantasy or sci-fi name parts.
const ENTRY = "The Hollow Choir";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 60 characters and 1 to 3 words; refuse anything else.
// The entry must also be a single line: a newline would break the
// "one name and nothing else" rule the judge weighs first.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 60 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  words.length < 1 ||
  words.length > 3
) {
  throw new Error(
    `entry "${ENTRY}" is ${ENTRY.length} chars / ${words.length} words, outside the 1-60 char, 1-3 word gate`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
