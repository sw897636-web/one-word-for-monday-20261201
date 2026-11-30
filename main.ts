import { mkdirSync, writeFileSync } from "node:fs";
// Lunaday: Monday is the Moon's day, so the new name says so plainly.
// A real day name, not a joke: it reads as a calendar word, says easily,
// and slides into every sentence Monday does.
const WORD = "Lunaday";
if (WORD.length < 1 || WORD.length > 20 || /\s/.test(WORD)) throw new Error("entry must be one word of 1-20 characters");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
