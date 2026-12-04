import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I've been updating since Tuesday, and honestly at this point the update IS my personality.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
