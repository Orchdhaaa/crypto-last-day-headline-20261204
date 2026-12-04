// The Headline From Crypto's Last Day — make.fun entry program.
//
// Writes one newspaper headline (1 to 200 characters) to entry.txt in
// the output directory, then leaves it there. No network, no secrets, no
// reads outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline, written the way a newspaper writes an obituary: the
// deceased named first, the age, the cause, and then the detail that
// makes the reader wince before laughing — the mourners are not family,
// they are the bagholders, and the service will be livestreamed.
const ENTRY =
  "CRYPTO DEAD AT 17: SURVIVED BY 40 MILLION BAGHOLDERS; FUNERAL TO BE LIVESTREAMED, TICKETS $49.99";

// Gate the line the same way the sealed scorer does: UTF-8 text of
// 1 to 200 characters, not whitespace-only, and no em dash. A second,
// byte-level guard keeps multi-byte text from ever sneaking past the
// character gate as a longer payload than the scorer expects.
function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 200) {
    throw new Error(`entry is ${count} characters, outside the 1-200 gate`);
  }
  const bytes = new TextEncoder().encode(text).length;
  if (bytes > 800) {
    throw new Error(`entry is ${bytes} UTF-8 bytes, over the 800-byte cap`);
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
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
