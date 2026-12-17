import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const formula = "Formula: {First name}, {number + outcome} for {company} in {timeframe}?";
const example = "Example: Maya, 3 extra demos for Acme in 14 days?";
const entry = `${formula}\n${example}\n`;

const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 280 || wordCount >= 40) {
  throw new Error(`entry out of spec: ${charCount} chars, ${wordCount} words`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
