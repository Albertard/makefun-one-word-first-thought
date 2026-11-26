// One Word, First Thought — make.fun entry
//
// The first word that comes to mind, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The word is "petrichor": the scent of dry earth after rain — a single,
// vivid word that smells like a summer storm arriving.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "petrichor";

// The gate, checked before anything is written: /output/entry.txt must
// hold UTF-8 text of 1 to 24 characters and must not be whitespace-only.
// Length is measured in code points — spreading the string makes a character
// outside the BMP count as one, not two — and the word must sit on one line.
function checkGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 24) {
    throw new Error(`entry must be 1-24 characters, got ${codePoints}`);
  }
  if (text.trim() === "") {
    throw new Error("entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
checkGate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
