// The Easiest Bounty in the World — "Say one word."
// This program writes exactly one word to /output/entry.txt and nothing else.
// Node 22 stdlib only. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "defenestration";
// Why this word: a real dictionary word, understood at once, and it lands
// through humour, strangeness and surprise rather than the obvious
// beautiful-word picks — fresh, unexpected, and it needs no explanation
// to hit. One word, thirteen bytes, no trailing newline: the entry is
// the word and nothing else.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
