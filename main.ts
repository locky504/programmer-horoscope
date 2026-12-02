// Funniest One-Line Programmer Horoscope
// Writes exactly one horoscope line to /output/entry.txt.
// The line is fixed text: same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const sign = "Leo";
const forecast =
  "a powerful figure will scrutinize your work this week and find it wanting";
const turn =
  "you, reviewing your own PR at 2 a.m., will approve it anyway";

const line = `${sign}: ${forecast} — ${turn}.`;

// The gate accepts UTF-8 text of 1 to 159 characters, not only whitespace.
function assertValid(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("horoscope must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("horoscope must be a single line");
  }
  if (text.length > 159) {
    throw new Error(`horoscope length ${text.length} exceeds 159`);
  }
}

assertValid(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
