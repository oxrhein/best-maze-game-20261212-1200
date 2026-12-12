# Sinta Has 90 Seconds to Cross Pasar Senen Before the Last KRL Leaves

[![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/c/best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/oxrhein/best-maze-game-20261212-1200/rank.svg)](https://make.fun/c/best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/oxrhein/best-maze-game-20261212-1200/reward.svg)](https://make.fun/c/best-maze-game-20261212-1200)

**31×21 stalls · 3 gates · 1 ticket-counter key · 90 seconds · stalls shuffle every 10s**

Sinta is at the far end of Pasar Senen with a bag of shopping, and the last
KRL leaves in 90 seconds. The night market is a maze whose walls are market
stalls — and every 10 seconds the stallholders shuffle them: some aisles
close, others open, though never so the way to the key or the gate is cut
off. Her lantern lights 4 stalls ahead; the rest is fog, and the map on the
right fills in as she walks. First find the 🔑 ticket-counter key, then
sprint for the blue KRL gate in the top-right corner. Score = seconds left
× 100 − steps. The train will not wait.

## How to play

- **Move:** WASD, arrow keys, or swipe. **R** restarts the same market,
  **N** deals a new one. Add `?seed=<number>` to the URL to replay or share
  the exact same market.
- **Watch the shuffle timer** (top-right): at zero the stalls move. A
  closing aisle can strand a plan; an opening one is a shortcut.
- **The map fills as you go** — explored stalls and aisles stay drawn, so a
  second run on the same seed is a race against your own route.
- Win by reaching the KRL gate with the key before the 90 seconds run out;
  lose and the last train leaves without her.

## Run it

Static files, no build step, no network: open `game/index.html` in a
desktop browser, or serve it locally:

```sh
node serve.ts          # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

Everything is one self-contained `game/index.html` (canvas, procedural
seeded maze, WebAudio sounds, no external assets). `main.ts` copies `game/`
and `screenshots/` to the output directory and writes `dossier.json` with
the vendored make.fun library.
