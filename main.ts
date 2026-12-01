// Placard from 3026 — a single-sentence museum wall card for the year 3026,
// explaining one ordinary 2026 household object to future archaeologists.
// Writes the placard to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PLACARD =
  "Television remote control, 2026: a slab of moulded black plastic with twenty-seven buttons, of which its owners pressed four, powered by batteries borrowed from the kitchen clock and returned only when the clock stopped.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PLACARD, "utf8");
console.log(PLACARD);
console.log(`(${PLACARD.length} characters)`);
