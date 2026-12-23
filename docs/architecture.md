# How a game is cut

The rules every game under `examples/` and the starter in `src/` keep. `bun run check` enforces the
limits and the import rules below.

## Modules

Use a class for a part that keeps state or Phaser objects across calls, and a function for a
one-off build step or a rule with no state of its own.

## Who may import whom

The gate (`.dependency-cruiser.cjs`) holds each of these:

- No import cycles.
- Every import resolves, and none leaves the checkout.
- A game and the starter import nothing from `tests/`, `unit/`, `studio/` or `scripts/`; their own
  `*.test.ts` and `*.spec.ts` may.
- A game imports only its own folder: no other game and not the starter. The starter imports no
  game.

## Limits

Blank lines and comments do not count.

| Limit                   | Value | Why                                                                    |
| ----------------------- | ----- | ---------------------------------------------------------------------- |
| Lines per file          | 250   | One responsibility reads in a few screens; more is a second one        |
| Lines per function      | 60    | A function fits on one screen, a scene's `create()` included           |
| Cyclomatic complexity   | 12    | McCabe's 10, plus the two guards most frame code starts with           |
| Block depth             | 3     | A loop, a condition and one more; deeper logic gets a name             |
| Parameters per function | 5     | A rectangle and a flag; an options object would allocate in `update()` |
