// Vibe Check entry (u-pucuys-vibe-check-d15fe71b).
//
// The line is true of a real codebase on this machine:
// ~/workspace/makefun/token-radar-01, lib/model.ts, which exports a function
// called kinshipFlags. It flags a protocol when it shares a first-word name
// stem with a different protocol whose token already trades — the code
// literally sizes a protocol up by whether its big brother has a token.
// The same file's comments repeat "nothing is hardcoded by name" as if the
// model were on trial, which is the same defensive vibe in miniature.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My codebase has a function called kinshipFlags that sizes up a protocol by whether its big brother already has a token.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${ENTRY_TEXT.length}`);
}
if (!ENTRY_TEXT.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
