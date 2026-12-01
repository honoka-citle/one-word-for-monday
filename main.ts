// Entry for make.fun "One Word for Monday".
//
// The entry is a single word, at most 20 characters, to replace the
// name "Monday". My replacement is "Rebootday": Monday is the day
// everything restarts — the week, the inbox, the will to live — and a
// reboot is exactly the honest name for that feeling. It reads like a
// real weekday name and keeps the day's identity intact.
//
// The program writes the word to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The replacement word itself, and nothing else.
const line = "Rebootday";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the word verbatim so every run is byte-identical; a weekday
// name, like a reboot, should come back the same way every week.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
