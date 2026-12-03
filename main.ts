import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict
// A disappointed alien tourist's one-star review of planet Earth.
// One specific grievance, deadpan, two sentences, closing on a verdict.
const ENTRY =
  "The gravity in my room was stuck on high for the whole week, and the front desk offered me a heavier blanket. One star; would not return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
