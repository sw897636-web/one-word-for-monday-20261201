import { mkdirSync, writeFileSync } from "node:fs";
// Lunday: Monday is the Moon's day, so the new name says so plainly.
// Two syllables, the same shape as Sunday and Monday, so it reads as a
// calendar word at first glance: brisk, sayable, and it slides into
// every sentence Monday does.
const WORD = "Lunday";
// Gate: one word, 1-20 characters, no whitespace. "Lunday" was chosen
// over the three-syllable "Lunaday": two syllables catch faster, recall
// after one hearing, and the shorter form keeps the brisk feel the
// first day of the working week needs.
if (WORD.length < 1 || WORD.length > 20 || /\s/.test(WORD)) throw new Error("entry must be one word of 1-20 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
