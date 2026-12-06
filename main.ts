import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "Calling it an agent is how a humble macro got a salary, a roadmap, and a launch event.";

const charCount = [...roast].length;
if (charCount < 1 || charCount > 160 || roast.trim().length === 0) {
  throw new Error(`entry gate failed: ${charCount} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
