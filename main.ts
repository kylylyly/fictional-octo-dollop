import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sentence =
  "I did see you waving, but the man asleep on the bell, the 8:12 timetable, and my own warm engine had already voted to call your stop scenic.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
process.stdout.write(sentence + "\n");
