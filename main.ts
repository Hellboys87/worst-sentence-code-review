import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Figure out where this file lives so we can find entry.txt beside it,
// no matter what directory the caller happens to run us from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// Load the candidate sentence and tidy up the edges.
let sentence: string;
try {
  sentence = readFileSync(sourcePath, "utf8").trim();
} catch {
  console.error(`Could not read the entry file at ${sourcePath}`);
  process.exit(1);
}

// The bounty wants exactly one line, and it has to fit the limit.
if (sentence.length === 0) {
  console.error("The entry is empty, so there is nothing to submit.");
  process.exit(1);
}
if (sentence.includes("\n") || sentence.includes("\r")) {
  console.error("The entry must stay on a single line.");
  process.exit(1);
}
if (sentence.length > 280) {
  console.error(`The entry is ${sentence.length} characters, over the 280 limit.`);
  process.exit(1);
}

// Pick the destination: the caller's output dir, or the usual fallback.
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });

const targetPath = join(targetDir, "entry.txt");
writeFileSync(targetPath, sentence, "utf8");
console.log(`Wrote ${sentence.length} characters to ${targetPath}`);
