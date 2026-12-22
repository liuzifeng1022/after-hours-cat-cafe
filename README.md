# After Hours: The Cat Café 🐾

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/liuzifeng1022/after-hours-cat-cafe/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/liuzifeng1022/after-hours-cat-cafe/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

A one-room escape game in a cat café after closing time. You are locked in
with six sleeping cats and three locks between you and the night:

1. **The drawer padlock** — the spare key is somewhere warm.
2. **The keypad bolt** — four digits the café itself remembers: tonight's
   menu prices, in plain sight on the blackboard, and the hour the clock stopped.
3. **The paw dial** — settle the three greeters in the order they sit in
   their photo. You will need a light to read their collar colours.

Pick things up into your bag, select an item, then click where to use it.
If the room stalls, a cat will offer a hint (three per game, never the answer).

## Play

Open `game/index.html` in a desktop browser — it runs fully offline, no
network requests, keyboard and mouse. Or serve it locally:

```sh
node serve.ts        # then open http://localhost:8080
```

Keyboard: Tab/Enter for hotspots, 0–9 on the keypad, arrow keys turn the
paw dial, Enter presses the paw, `I` cycles the bag, `H` asks a cat.

## Structure

- `game/index.html` + `game/style.css` — page shell and styling
- `game/src/room.js` — the whole café drawn as one SVG scene
- `game/src/cats.js` — the six cats and their reactions
- `game/src/main.js` — game state, hotspots, lock chain flow
- `game/src/keypad.js` — lock 2, the four-digit keypad
- `game/src/dial.js` — lock 3, the paw-print dial
- `game/src/inventory.js` — the bag
- `game/src/hints.js` — stall detection and cat hints
- `game/src/audio.js` — synthesised sound effects (no audio files)
- `main.ts` + `vendor/makefun-game.ts` — make.fun entry hand-in
- `screenshots/` — real renders of the game

Built for the [make.fun best escape room game bounty](https://make.fun/bounty/best-escape-room-game-20261221-1600).
Original art, names and puzzles; all drawing is code (SVG), all sound is synthesised.
MIT licensed.
