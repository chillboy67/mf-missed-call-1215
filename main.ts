import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: specific enough to sting, absurd enough to forgive.
// The villain is last week's meeting link, not an alarm clock or traffic.
const entry =
  "Sorry, I joined last week's link at 8:59 and presented to nobody for nine minutes before it asked me to rate the call.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

function validate(text: string): void {
  const chars = [...text].length; // count code points, as the gate does
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.includes("\n") || text.includes("  ")) {
    throw new Error("entry must be one clean single line");
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
