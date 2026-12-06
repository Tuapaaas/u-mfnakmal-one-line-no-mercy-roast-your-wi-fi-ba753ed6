import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, No Mercy: Roast Your Wi-Fi — make.fun bounty entry.
//
// The roast: my Wi-Fi is not broken, it is selective. It works in every
// room of the flat except the one I am sitting in, as if the router filed
// paperwork to keep its distance from my desk. Full bars everywhere else,
// nothing where it matters — a network with a restraining order.
const ROAST =
  "My Wi-Fi works everywhere except where I sit — it has a restraining order against my desk.";

function main(): void {
  // Gate: entry.txt must be UTF-8 text, 1-180 characters, a single line
  // that is not only whitespace. Validate before writing anything.
  if (ROAST.length < 1 || ROAST.length > 180) {
    throw new Error(`Roast must be 1-180 characters, got ${ROAST.length}`);
  }
  if (ROAST.includes("\n") || ROAST.includes("\r")) {
    throw new Error("Roast must be a single line with no line breaks");
  }
  if (ROAST.trim().length === 0) {
    throw new Error("Roast must not be only whitespace");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outputDir, { recursive: true });
  // Write exactly the line, no trailing newline: the file is the line,
  // and the gate counts every character, so nothing extra may sneak in.
  writeFileSync(join(outputDir, "entry.txt"), ROAST, "utf8");
  console.log(`Wrote entry.txt (${ROAST.length} of 180 chars)`);
  console.log(ROAST);
}

main();
