import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I've been updating since Tuesday, and honestly at this point the update IS my personality.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
