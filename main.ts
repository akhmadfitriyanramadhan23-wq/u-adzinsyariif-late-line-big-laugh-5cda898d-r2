// Late Line, Big Laugh — re-entry #2 (fresh build, 3 Dec 2026)
// Writes one short, funny excuse for being late to work to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate bounds from the kit's RULES.txt: UTF-8 text, 1-140 characters.
const MIN_CHARS: number = 1;
const MAX_CHARS: number = 140;

const LATE_LINE: string =
  "My GPS rerouted me to a wedding in Bogor, so I ate two plates at the buffet on Jalan Pajajaran before I realised the bride was not my boss.";

const OUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE: string = "entry.txt";

function main(): void {
  // Keep the line inside the gate: one line, 1-140 characters.
  if (LATE_LINE.length < MIN_CHARS || LATE_LINE.length > MAX_CHARS) {
    throw new Error(
      `entry length ${LATE_LINE.length} outside ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (LATE_LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, OUT_FILE), LATE_LINE + "\n", "utf8");
}

main();
