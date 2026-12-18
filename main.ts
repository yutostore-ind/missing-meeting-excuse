import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I was so prepared I joined the meeting link from yesterday, presented to an empty room, and left proud.";
const MAX_ENTRY_CHARS = 150;
const MAX_ENTRY_WORDS = 20;

if (ENTRY.length === 0 || ENTRY.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be one line with no surrounding whitespace");
}
const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
if (wordCount > MAX_ENTRY_WORDS) {
  throw new Error(`entry must be at most ${MAX_ENTRY_WORDS} words, got ${wordCount}`);
}
if (!ENTRY.endsWith(".") || ENTRY.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
