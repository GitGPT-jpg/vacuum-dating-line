// Funniest Robot Vacuum Dating Bio — make.fun entry (Node 22).
// The program writes a single dating-bio line to /output/entry.txt.
// Gate: UTF-8 text, 1-160 chars, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const OUT = resolve(outDir, "entry.txt");
const MAX_CHARS = 160;

// Candidate bios, written for this bounty. The picker favours a line that
// sounds like a dating profile, leans on a vacuum-specific quirk, and
// ends on the joke rather than trailing off.
const candidates: string[] = [
  "I bump into furniture, eat your socks, and always come back — looking for someone who appreciates great suction and low expectations.",
  "Serial monogamist: I commit to one room at a time and I never, ever leave a crumb behind.",
  "My love language is bumping gently into your ankles at 2am and pretending it was on purpose.",
];

function score(line: string): number {
  let points = 0;
  if (/suction|crumb|bump|room|socks/.test(line.toLowerCase())) points += 3;
  if (/looking for|love language|monogamist/.test(line.toLowerCase())) points += 2;
  points -= Math.abs(line.length - 105) / 50;
  return points;
}

const line = candidates
  .map((text) => ({ text, points: score(text) }))
  .sort((a, b) => b.points - a.points)[0].text
  .trim();

// Self-check: one non-blank line, inside the cap, no trailing newline
// written (the gate counts every character in the file).
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n") || !/\S/.test(line)) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars on one line; got ${line.length}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(`bio written from ${scriptDir} to ${OUT} (${line.length} chars)`);
