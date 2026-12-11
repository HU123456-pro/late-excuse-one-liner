// Funniest One-Line Excuse for Being Late — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Two culprits stack (the self-moving invite, the cat on the keys) and the
// punchline concedes the argument to the cat, which is what makes it
// repeatable. Deliberately different from the sibling late-excuse entry:
// domestic chaos here, neighborly rescue there.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "I would have been early, but my calendar invite moved itself an hour earlier, my cat sat on my keys like a tiny bouncer, and honestly the cat had the stronger argument.";

// The sealed gate accepts only UTF-8 text of 1 to 200 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-200`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
