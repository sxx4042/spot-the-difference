[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sxx4042/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sxx4042/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Spot the Difference （找不同）

An original, complete spot-the-difference game that plays **offline** in a desktop
browser from its own static files. No network requests, no dependencies, no build
step. All scenes are hand-drawn SVG in code; all sounds are synthesized with WebAudio.

Entry for the make.fun bounty "Make the best spot the difference game"
(https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## How to play

Open `game/index.html` in desktop Chrome (or serve this folder: `node serve.ts`,
then http://localhost:8080).

Two near-identical pictures sit side by side. Click a difference on either picture:
both pictures get a green ring marker, you score 100 points, and the counter shows
how many remain. A wrong click costs 20 points and counts as a miss. Each level has
3 hints (a hint flashes one unfound difference, −30 points). Finish faster with
fewer misses and hints to earn up to 3 stars. Keys: `H` hint, `R` restart.

## Levels

1. **Seaside Town** — easy, 5 differences (the sun's sunglasses, the lighthouse
   lamp, the boat's flag, a beach umbrella panel, a starfish)
2. **Forest Camp** — medium, 7 differences (crescent vs full moon, a winking owl,
   the tent door, the campfire, a lantern, a mushroom, a rabbit's ear)
3. **Corner Café** — hard, 8 differences (the clock tower time, coffee steam, the
   awning, window-box flowers, the traffic light, bicycle-basket flowers, the
   cat's bell, a missing pigeon)

Timer, score, miss counter, progress pips, pause screen, sound toggle and a
star-rated level-complete summary are all included.

## Layout

- `game/index.html` — the whole game, one self-contained file
- `screenshots/` — 4 real renders (levels 1–3 mid-play with found markers and
  remaining counters, plus the start screen)
- `main.ts` — hand-in program (Node 22, standard library only): copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json` with the vendored
  make.fun library. Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged
- `serve.ts` — tiny static server for local play (optional)

MIT licensed — see `LICENSE`.
