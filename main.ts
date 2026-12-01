import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Gym Excuse — one line, spoken like a real person dodging leg day.
const LINE_A = "My legs filed a formal complaint after yesterday's stairs, ";
const LINE_B = "so I'm skipping the gym to settle out of court.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
