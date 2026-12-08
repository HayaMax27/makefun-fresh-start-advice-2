// One Line, Anyone: Advice for a Fresh Start
// A program that writes one sentence of advice for someone starting
// over to /output/entry.txt.
//
// The line is one concrete thing to do tonight, not a slogan: lay out
// tomorrow's first step where you cannot miss it, so the fresh start
// begins with a small promise you keep before breakfast.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Put your shoes by the door tonight, and write tomorrow's first small step on a card you will see at breakfast.";

// The gate allows 1-120 characters: refuse to write anything outside
// that range instead of handing the judge an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(
    `Advice line is ${LINE.length} characters, must be 1-120.`,
  );
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("Advice line must be a single line with no extra whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader collects outputs as another user, so leave the file
// readable by everyone.
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
