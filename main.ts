import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: personify the alarm as a well-meaning traitor — that turn
// is funnier than claiming it never rang.
// Craft note: the closing contrast (spiritually rested, professionally
// apologetic) lets the excuse admit fault while still landing a joke.
const entry =
  "My alarm did go off — it just chose mercy, snoozed itself, and left a note saying, 'He needs sleep more than punctuality,' so I arrived spiritually rested and professionally apologetic.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n", "utf8");
console.log(entry);
