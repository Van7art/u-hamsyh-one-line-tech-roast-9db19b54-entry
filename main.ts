// One-Line Tech Roast — entry program (make.fun program/v1, Node 22).
//
// The entry is a single line of text written to /output/entry.txt. The
// judge compares one-liners pairwise and weighs, most important first:
//   1. a pointed, funny jab at tech or AI in one line;
//   2. a genuine surprise turn (setup, then a snap somewhere unexpected);
//   3. a specific, recognisable target — not the oldest printer/robot/
//      cloud jokes;
//   4. few words, every word earning its place;
//   5. clean to read out loud, with a clean final beat.
// The jab lands on the technology, never on a person.
//
// Three candidate lines were written and scored against that brief:
//
//   A. "My AI assistant promised to save me time, so now I spend it
//      explaining my job to a chatbot that confidently misunderstands
//      it." — on-topic and a good turn, but wordy at 131 characters and
//      its final beat ("confidently misunderstands it") lands soft.
//
//   B. "My password manager forgot my password, so now I keep the master
//      key in a note called 'definitely-not-passwords'." — the chosen
//      line. The setup names the one tool whose entire job is
//      remembering, then snaps it into forgetting; the target is specific
//      and recognisable, every word works, and the final beat — the note
//      called 'definitely-not-passwords' — is the laugh itself.
//
//   C. "My phone says its battery health is 87% — still higher than my
//      trust in its updates." — the punchiest at 84 characters and a
//      clean beat, but its turn (health percentage vs. trust) is a
//      comparison, not a snap, so B beats it on criterion 2.
//
// The chosen line is 113 characters of plain ASCII, inside the gate's
// 1–160 characters, and it is written byte-identically on every run:
// no randomness, no clock, no input — so the grader's two runs agree.

import { mkdirSync, writeFileSync } from "node:fs";

// The roast, exactly as judged. Written with no trailing newline so the
// file holds the line and nothing else (113 bytes).
const ROAST =
  "My password manager forgot my password, so now I keep the master key in a note called 'definitely-not-passwords'.";

// Self-check the same gate the sealed scorer applies: UTF-8 text of
// 1–160 characters, not only white space. Refuse to write an invalid
// entry rather than ship one the judge never sees.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  throw new Error(
    `roast fails the gate: ${ROAST.length} characters, must be 1-160 and non-blank`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
