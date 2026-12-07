# The Lantern Keeper of Emberwick

[![best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/gdd-sys/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/gdd-sys/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point and click adventure game, built for the [make.fun bounty "Make the best point and click game"](https://make.fun/bounty/best-point-and-click-game-20261206-2000) ($100 prize pool, top 50 split it).

## The game

You are **Wren**, a young lantern-mender in the village of **Emberwick**. Tonight is the Firefly Festival — and the Grand Lantern in the village square has gone dark. **Tilda**, the old clockmaker, knows what it needs: a spare wick from her locked chest, and living light from the firefly bush.

- **A painted scene**: the square at dusk, with Wren, Tilda, the dark Grand Lantern, the glowing firefly bush, the locked chest and the flower pots — all drawn in code, no image files.
- **Three (actually five) hotspots that look usable**: the lantern, the firefly bush, the flower pots, Tilda's chest, and Tilda herself.
- **Dialogue**: Tilda remembers what you have done — her lines change after every puzzle step.
- **Inventory strip with two objects** to start (Honey Pot, Empty Jar), growing as you find the brass key and the lantern wick.
- **A puzzle solved from the story, not by combining everything**: honey lures the fireflies down, the jar catches them, the key opens the chest, the wick and the light wake the lantern.
- **Click to walk** (Wren walks to what you click), a cursor that names what a click will do, keyboard support (Space to talk, Esc to put an item away, 1–5 to pick an item, R to restart), and small synthesised sounds. A wrong combination gets a gentle hint instead of a dead end — the game always tells you why something didn't work.

## Play it

Serve `game/` with any static server and open `index.html` in desktop Chrome. No network requests, no build step, no libraries — just the files under `game/`.

```sh
node serve.ts   # serves game/ at http://localhost:8080 (serve.ts is a helper, not part of the entry)
```

Or open `game/index.html` directly from disk.

## How it is built

- `game/index.html` + `game/style.css` — the page.
- `game/src/main.js` — boot, input, game loop.
- `game/src/game-state.js` — the session state and the objective line.
- `game/src/scene-painter.js` — paints the square at dusk.
- `game/src/character-sprite.js` — draws Wren and Tilda.
- `game/src/hotspots.js` — the clickable places and their labels.
- `game/src/dialogue-lines.js` — Tilda's memory-aware dialogue.
- `game/src/dialogue-box.js` — the dialogue panel.
- `game/src/inventory.js` — the inventory strip and item icons.
- `game/src/puzzle-logic.js` — the puzzle: using objects on places.
- `game/src/walk-controller.js` — click-to-walk movement.
- `game/src/cursor-hints.js` — cursor and hover labels.
- `game/src/sound-effects.js` — synthesised WebAudio sounds.
- `game/src/render.js` — draws one frame, in order.
- `game/src/shot-staging.js` — stages the four screenshots (`?shot=start|talk|puzzle|win`).
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with `vendor/makefun-game.ts`.

## Screenshots

The four shots under `screenshots/` are real renders of the game's own code in a browser: the opening conversation, talking with Tilda, the puzzle's last step, and the lit lantern.

## License

MIT — see [LICENSE](LICENSE).
