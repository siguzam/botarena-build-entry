[![Bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![Rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/siguzam/botarena-build-entry/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![Reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/siguzam/botarena-build-entry/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

# BotArena: A Replayable Duel Arena

## Open the game

Open `game/index.html` directly in desktop Chrome. There is no build step, server, dependency install, or network access. The complete app runs locally from the single HTML file.

## Rules

A duel has exactly 30 delivery orders. Each order needs 1–5 capacity and has a price ceiling of 8–28 points. Each bot begins with 24 capacity. The unit cost is 3 points. A bot may pass or submit an integer bid above cost and at or below the ceiling, provided it can cover the order. The lowest valid bid wins; an equal bid goes to seat A. The winner spends the order capacity and earns the bid minus cost. The same order sequence is played a second time with the seats swapped. Combined higher score wins; equal scores draw.

## Bot interface

Each bot implements `run(state)` and returns an integer bid or `null` to pass. The state fields are `orderSize`, `ceiling`, `capacity`, `opponentCapacity`, `ordersLeft`, `ownScore`, `opponentScore`, `seed`, and zero-based `index`.

```js
ExampleBot: {
  run: state => state.capacity >= state.orderSize
    ? Math.min(state.ceiling, 6)
    : null
}
```

To add a bot, add a named entry to the `bots` object near the start of the inline script in `game/index.html`. Keep the decision deterministic for reproducible results. The built-ins are Sprint (low bids for volume), Marge (margin bids), Taktik (capacity and remaining-order adaptation), and Zufall-fix (seeded pseudo-random bids).

## Screens

- **Arena** — choose both bots and a seed, play/pause, step backward or forward, and inspect bids, winners, remaining capacity, scores, and the log hash.
- **Replay** — enter the same bots and seed, move through all 60 seat decisions, and read why each order was won or lost.
- **Leaderboard** — round robin among all built-in bots; each pair plays both seat orders on five fixed seeds. Wins score 3 league points, draws 1, and losses 0; average score is also shown.
- **Version comparison** — compare Base, Bold, and Careful variants against three opponents on identical seeds, with score differences and changed bid orders.
- **Developer** — interface reference, bot descriptions, and full duel-log JSON export and import by file or pasted text.

## Determinism and hash

The order generator and Zufall-fix bot use mulberry32 seeded from an integer. Identical bots and seed produce the same orders and decisions. The app computes an eight-digit FNV-1a hexadecimal hash from the JSON serialization of the complete 60-entry duel log.

## Screenshots

- `screenshots/1-arena.svg`
- `screenshots/2-replay.svg`
- `screenshots/3-leaderboard.svg`
- `screenshots/4-compare.svg`

## Build entry

Run `MAKEFUN_OUTPUT_DIR=out-test node main.ts` with Node 22. The stdlib-only entry copies `game/`, `screenshots/`, and `dossier.json` to the output directory, which defaults to `/output`.
