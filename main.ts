import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputName = readdirSync(inDir).sort()[0];
const input: Buffer = inputName ? readFileSync(join(inDir, inputName)) : Buffer.alloc(0);

// Split into lines as Buffers (byte-exact), dropping the final empty
// piece produced by the single trailing newline.
const lines: Buffer[] = [];
let start = 0;
for (let i = 0; i < input.length; i++) {
  if (input[i] === 10) {
    lines.push(input.subarray(start, i));
    start = i + 1;
  }
}
if (start < input.length) lines.push(input.subarray(start));

const seen = new Set<string>();
const kept: Buffer[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const key = lines[i].toString("latin1");
  if (!seen.has(key)) {
    seen.add(key);
    kept.push(lines[i]);
  }
}
kept.reverse();
const parts: Buffer[] = [];
for (const line of kept) parts.push(line, Buffer.from("\n"));
const output = Buffer.concat(parts);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), output);
process.stdout.write(output);
