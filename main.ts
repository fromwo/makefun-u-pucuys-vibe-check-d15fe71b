// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// The joke's structure: the repo is a museum gift shop with one exhibit — a single
// TypeScript file guarded by three live badges and an MIT LICENSE, all of which
// exist to protect one sentence that took longer to justify than to write.
// The laugh lands on the turn from ceremony to confession: "standing guard" makes
// the badges and LICENSE sound like bouncers, then the punchline admits the thing
// they guard is just one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This repo’s vibe: one TypeScript file, three live badges, and an MIT LICENSE all standing guard over a single sentence that took longer to justify than to write.";

// Gate self-check: 1–199 characters, no leading/trailing whitespace, single line.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`ENTRY must be 1-199 characters, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
