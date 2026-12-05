import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out the instant the production database is gone.
const ENTRY =
  "On the bright side, that GDPR deletion request from the angry user is now fully complied with.";

// Single output file required by the competition gate: exactly one line,
// 1-140 chars, UTF-8, no trailing newline.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
