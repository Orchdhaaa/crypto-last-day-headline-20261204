// The Headline From Crypto's Last Day — make.fun entry program.
//
// Writes one newspaper headline (at most 200 characters) to entry.txt in
// the output directory, then leaves it there. No network, no secrets, no
// reads outside this repository.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline: a classic newspaper obituary. Crypto is pronounced dead
// at 17 (genesis block 2009, last day 2026), and the "survived by" line
// is the joke: the only things that outlive it are the wreckage it left
// behind — a pile of dead coins and one exchange that got rich anyway.
// It reads like a real headline because it is built like one: the death
// notice first, then the survivors.
const ENTRY =
  "CRYPTO, 17, DIES AFTER LONG ILLNESS; SURVIVED BY 14,000 DEAD COINS AND ONE VERY RICH EXCHANGE";

// Gate the line the same way the sealed scorer does: UTF-8 text of
// 1 to 200 characters, not whitespace-only, and no em dash. The sealed
// scorer also counts bytes, so reject any line whose UTF-8 byte length
// would exceed the character budget even if the character count fits.
function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 200) {
    throw new Error(`entry is ${count} characters, outside the 1-200 gate`);
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > 200) {
    throw new Error(`entry is ${bytes} bytes, outside the 200-byte budget`);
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
