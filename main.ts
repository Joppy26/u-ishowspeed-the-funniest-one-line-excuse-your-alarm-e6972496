import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke lands by letting the alarm clock plead its own case like a wronged employee, so every snooze becomes evidence and the final throw reads as a resignation letter.
const entry =
  "I did ring at 7. You snoozed me nine times, threw me across the room, and I accepted that as my formal resignation.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
