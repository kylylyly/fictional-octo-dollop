import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const sentence = "Sorry, we locked ourselves in for a tiny protest\u2014after years in your coat pocket, we demand weekends off.";
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
