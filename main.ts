// One Sentence to Grow AgentQuest — entry writer.
// Writes the growth idea to /output/entry.txt (gate: 1-240 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ideaBlock =
  "Show a 7-day check-in streak on every badge that unlocks a rarer frame at day 7,";
const causeBlock =
  " so holders return daily to protect the streak and new wallets mint to start one.";

// One sentence, assembled from the two blocks above; the judge reads exactly this.
const entry = ideaBlock + causeBlock;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
