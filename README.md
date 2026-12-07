# The Last Light of Gull Rock

![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/xxkej/gull-rock-lighthouse/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/xxkej/gull-rock-lighthouse/reward.svg)

An original point and click adventure for the [make.fun “Make the best point and click game” bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

You are Wren, the new keeper of Gull Rock lighthouse. A storm is coming, the lamp is dark, and the ship *Meridian* is due before dawn. Light the lamp before she reaches the rocks.

## Play

Open `game/index.html` in a desktop browser — no build step, no network, no dependencies. Or serve it locally:

```
node serve.ts   # then open http://localhost:8080
```

Click glowing spots to look, take and talk. Click an item in your pack, then click where it belongs: oil goes in the lamp, a cloth cleans the lens, the crank winds the socket three times, and a match lights it all. The gull remembers whether you fed him.

Three scenes (cliff path, keeper's study, lamp room), six takeable items, five puzzle steps, one dawn ending — and a Play again button.

## Layout

- `game/` — the game itself: `index.html`, `style.css`, `src/` (one module per job: config, state, dialogue, puzzles, scenes, render, input, shots, main)
- `screenshots/` — 4 real renders of the game
- `main.ts` — the entrypoint: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's library, unchanged
