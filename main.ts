// The Headline From Crypto's Last Day — make.fun entry program.
//
// Writes one newspaper headline (at most 200 characters) to entry.txt in
// the output directory, then leaves it there. No network, no secrets, no
// reads outside this repository.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline: crypto's obituary, written the way a newspaper writes one.
// "DEAD AT 17" dates it (genesis block 2009, last day 2026), and the
// "in lieu of flowers" line is the punchline: the family of a dead
// cryptocurrency does not want flowers, it wants fiat — the one currency
// crypto spent its whole life mocking. It reads like a real headline
// because it is built like one: subject, age, and the family's request.
const ENTRY =
  "CRYPTO DEAD AT 17: Family Asks That In Lieu of Flowers, You Send Fiat";

// Gate the line the same way the sealed scorer does: UTF-8 text of
// 1 to 200 characters, not whitespace-only, and no em dash.
function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 200) {
    throw new Error(`entry is ${count} characters, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (text.includes("\u2014")) {
    throw new Error("entry contains an em dash");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line, no line breaks");
  }
  return count;
}

const chars = checkGate(ENTRY);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read it back and prove the file on disk is exactly the gated line:
// a stray newline or a partial write must fail loudly, not ship.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the gated entry");
}
checkGate(written);
console.log(`wrote ${chars} characters to ${outPath}`);
