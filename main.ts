import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = "I missed the deadline because my cat slept on my keyboard, autosaved 400 pages of 'g' as the final draft, and the client replied with just 'g'.";

if (entry.length >= 180) throw new Error(`entry too long: ${entry.length} >= 180`);
if (entry.includes("\n")) throw new Error("entry must be one line");
if (!/[.!?]$/.test(entry)) throw new Error("entry must end with punctuation");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
