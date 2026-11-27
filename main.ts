// Entry for "Weirdest Job Title: Blind Judge Showdown" (make.fun).
// Writes a single job title — 60 characters or fewer, nothing else —
// to entry.txt. Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One job title: real-sounding, with a single specific funny twist.
const TITLE = 'Professional Apologizer for Airlines That Lost Your Luggage';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TITLE + '\n', 'utf8');
