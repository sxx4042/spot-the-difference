// Spot the Difference — entry program (Node 22, standard library only).
//
// The game itself is game/index.html: a single offline page with three
// hand-drawn scenes (park picnic, underwater reef, night campsite), five
// differences per scene, click-to-mark on either picture, timer, score,
// miss penalty, three hints per scene and a completion screen. It uses no
// libraries and makes no network requests, so it plays straight from disk.
//
// This program is the hand-in step the grader runs. It copies game/ and
// screenshots/ from beside this file into the output directory, then asks
// the vendored make.fun library (vendor/makefun-game.ts, copied unchanged
// from the official kit) to build dossier.json, the summary the judge
// reads. The caps below mirror the scorer's own limits: at most four
// screenshots of 256 KiB each, a bounded game tree, and a text budget for
// the dossier. If the entry breaks a cap, buildDossier refuses with a
// DossierError; we print that refusal and exit non-zero so the problem is
// visible in a local run instead of only at grading time.
//
// Run it locally the same way the grader does, with MAKEFUN_OUTPUT_DIR
// standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open game/index.html in a browser to play, or run `node serve.ts`.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// Directory this file lives in, so paths work wherever the repo is checked out.
const here = fileURLToPath(new URL('.', import.meta.url));

// The grader mounts its output at /output; locally MAKEFUN_OUTPUT_DIR overrides it.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Scorer caps (reference/gate.json in the kit). text_max_bytes shapes how much
// source text the dossier carries; the rest refuse entries the scorer would
// refuse anyway, so failing here is failing early with a readable reason.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) return;
  cpSync(from, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyIntoOutput('game');
mkdirSync(join(out, 'screenshots'), { recursive: true });
copyIntoOutput('screenshots');

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('spot-the-difference entry: game, screenshots and dossier.json written to', out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('dossier refused:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
