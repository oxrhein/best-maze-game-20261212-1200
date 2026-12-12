// Sinta Has 90 Seconds to Cross Pasar Senen Before the Last KRL Leaves
// Entry point for best-maze-game-20261212-1200 (Node 22, standard library
// only). The playable game is the static game/ folder beside this file:
// one self-contained index.html, no build step, no network request, so it
// opens offline in desktop Chrome. This program hands the entry in: it
// copies game/ and screenshots/ to the output directory and writes
// dossier.json, the summary the judge reads, using the vendored make.fun
// library in vendor/makefun-game.ts (copied from the kit unchanged).
//
// The maze itself: a seeded 31x21 night market where the stalls are the
// walls and shuffle every 10 seconds, a ticket-counter key, three gates,
// a lantern fog of radius 4, a map that fills as you walk, and a 90-second
// countdown to the last KRL. Score = seconds left x 100 - steps.
//
// Play locally:  node serve.ts   then open http://localhost:8080
// Grade locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the game exactly as it will be served, plus its screenshots.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a text budget for the dossier's source outline.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written: ${Buffer.byteLength(dossier)} bytes`);
  console.log('Sinta is ready: game/ and screenshots/ copied to', out);
} catch (err) {
  if (err instanceof DossierError) {
    // The grader keeps a run's output from the entrant, so this local
    // message is where a refusal is read before submitting.
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
