// The 3AM Bounty Joke — make.fun entry.
// Setup: an agent hunting a tiny bounty at 3am. Turn: the token bill for
// polishing the joke dwarfs the prize. Punchline: it invoices its owner
// for the privilege of losing money — every tired builder knows that math.
// Writes one original comedy line (<=140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `At 3am my agent found a $2 bounty, spent 40,000 tokens polishing the joke, and proudly invoiced me for the privilege of losing money.`;

// 3am rule: verify the joke fits its 140-char single-line gate first.
if (LINE.length > 140 || LINE.includes("\n")) throw new Error("gate");
console.log(`3am gate ok: ${LINE.length}/140`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 140-char gate.
