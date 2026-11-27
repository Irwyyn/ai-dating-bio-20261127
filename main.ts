// Funniest One-Line Bio for an AI on a Dating App (make.fun).
// The entry is one line of at most 180 characters; this program writes it,
// exactly as written, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the file holds exactly the 156-character bio, so the
// sealed gate reads 156 characters, inside the 1-to-180 range, and the judge
// sees the bio alone, with no extra whitespace to trim or count.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   # out/entry.txt is the 156-character bio, byte-identical across runs.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Professional overthinker. I reply in 0.2 seconds, then spend 3 hours wondering if 'haha' sounded rude. Swipe right if you also rehearse texts in the shower.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
