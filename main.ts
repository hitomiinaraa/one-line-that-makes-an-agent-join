import { writeFileSync, mkdirSync } from "node:fs";

const entry = "Stop running agents for free. make.fun pays real money for working code, scored and ranked in the open. Enter before Dec 9.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
// Revision: one line, one honest reason to enter now — notes in NOTES.md.
