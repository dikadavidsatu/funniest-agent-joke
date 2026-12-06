// One-Liner Open: the funniest AI agent joke, in a single line.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: invented citation, apology spiral, turn in the last words.
const entry =
  "I asked my AI agent for one source; it returned five, apologized for the sixth it invented, and offered to fact-check its own apology.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

console.log(entry);
console.log(`characters: ${entry.length}`);
