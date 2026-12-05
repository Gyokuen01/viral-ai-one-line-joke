import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke for the make.fun competition
// "Viral AI One-Line Jokes" (u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee).
// The program writes exactly one line, at most 280 characters, to /output/entry.txt.
const JOKE =
  "I asked my AI to write my resignation letter; it wrote it, sent it, and applied for my job.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
