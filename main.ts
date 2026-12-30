import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputName = readdirSync(inDir).sort()[0];
const input = inputName ? readFileSync(join(inDir, inputName), "utf8") : "";

function isBalanced(line: string): boolean {
  const closeFor: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  const stack: string[] = [];
  for (const c of line) {
    if (c === "(" || c === "[" || c === "{") stack.push(closeFor[c]);
    else if (c === ")" || c === "]" || c === "}") {
      if (stack.pop() !== c) return false;
    }
  }
  return stack.length === 0;
}

const lines = input.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const output = lines.length ? lines.map((l) => String(isBalanced(l))).join("\n") + "\n" : "";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), output, "utf8");
process.stdout.write(output);
