import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict
// A disappointed alien tourist's one-star review of planet Earth.
// One specific grievance, deadpan, two sentences, closing on a verdict.
const ENTRY =
  "The gravity in my room was stuck on high for the whole week, and the front desk offered me a heavier blanket. One star; would not return.";

// The bounty requires 1-250 chars and at most two sentences; fail loudly
// rather than writing an entry the judge would reject outright.
const sentenceCount = (ENTRY.match(/[.!?]+/g) ?? []).length;
if (ENTRY.length < 1 || ENTRY.length > 250 || sentenceCount > 2) {
  throw new Error(
    `entry violates constraints: ${ENTRY.length} chars, ${sentenceCount} sentences`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
