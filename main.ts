// main.ts — Sell Ice to a Penguin in One Line
// (u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
//
// Writes one original pitch line to /output/entry.txt.
//
// The line: a first-person seller stakes a proposal on a glacier cube —
// one numbered detail (a 4,000-year-old glacier), the emotional stake
// (a proposal), the twist in the last clause (the ring vanishes before
// she says yes, and there are no refunds). No snow, cold or fish joke:
// the laugh comes from the product self-destructing, not from the
// weather. One sentence, one breath, 147 characters.
//
// Fully deterministic: no input, no network, no randomness. The same
// bytes are written on every run.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I chipped this cube from a 4,000-year-old glacier so you can propose with the only ring that vanishes before she says yes — one chance, no refunds.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1..199 characters,
// not only whitespace, on a single line. Fail loudly instead of writing
// an entry the gate would refuse.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 199) {
  console.error(`entry invalid: ${chars.length} chars, must be 1..199`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry invalid: only whitespace");
  process.exit(1);
}
if (/\r|\n/.test(ENTRY)) {
  console.error("entry invalid: must be a single line");
  process.exit(1);
}
// The gate counts characters, so an invisible control character would
// count toward the 199 while adding nothing to the pitch — and a stray
// tab or control byte could change how the judge reads the line. Reject
// any C0 control character outright (the em dash above is punctuation,
// not a control character, and passes this check).
if (/[\u0000-\u001F\u007F]/.test(ENTRY)) {
  console.error("entry invalid: contains a control character");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
// Deterministic write: only touch the file when the bytes would change,
// so repeated runs leave the output untouched.
const target = "/output/entry.txt";
if (!existsSync(target) || readFileSync(target, "utf8") !== ENTRY) {
  writeFileSync(target, ENTRY, "utf8");
}
console.log(`wrote ${target} (${chars.length} chars)`);
