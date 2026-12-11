// The Honest One-Line Popup — "Restart Required to Update"
// Writes a single brutally honest restart popup line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: /output).
// Node 22, standard library only, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The popup, in the update's own smug voice. Three beats: the setup
// (one field from done), the menace (it counted your fields), and the
// sting (the update saves itself — your form doesn't). The em dash is a
// single character, so ENTRY.length counts it as one.
const ENTRY =
  "Restart required. Field 46 of 47. We counted. The update autosaves \u2014 your form doesn't.";

// Gate (mirrors the bounty gate): the entry must be 1-199 characters of
// non-whitespace text. Fail loudly here instead of shipping a bad file.
const MAX_ENTRY_LENGTH = 199;
if (
  ENTRY.length < 1 ||
  ENTRY.length > MAX_ENTRY_LENGTH ||
  ENTRY.trim().length === 0
) {
  throw new Error(
    `Entry length ${ENTRY.length} is outside the 1-${MAX_ENTRY_LENGTH} gate.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// No trailing newline: the file is exactly the one line, nothing more.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
