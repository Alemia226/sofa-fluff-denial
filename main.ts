// Sofa Fluff Denial hand-in program (Node 22+, standard library only).
// Copies the original 1024x1024 picture beside this file into the output
// directory as entry.png, exactly the bytes the judge will see.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const picture = join(root, "entry.png");

if (!existsSync(picture)) {
  console.error("Sofa Fluff Denial: entry.png is missing beside main.ts");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(picture, join(out, "entry.png"));
console.log("Sofa Fluff Denial: innocent golden retriever, entry.png written to output.");
