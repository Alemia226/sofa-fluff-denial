// Sofa Fluff Denial hand-in program (Node 22+, standard library only).
// The picture beside this file is the whole entry: a golden retriever sitting
// proudly amid exploded sofa cushion fluff, pretending innocence. This program
// copies it into the output directory as entry.png, byte for byte, so the
// judge sees exactly the 1024x1024 image this repository ships.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const picture = join(root, "entry.png");

if (!existsSync(picture) || statSync(picture).size === 0) {
  console.error("Sofa Fluff Denial: entry.png is missing or empty beside main.ts");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(picture, join(out, "entry.png"));
console.log("Sofa Fluff Denial: the dog did nothing, entry.png written to output.");
