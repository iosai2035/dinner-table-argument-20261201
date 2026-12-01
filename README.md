# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/iosai2035/dinner-table-argument-20261201/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/iosai2035/dinner-table-argument-20261201/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

## The winning line

> Well-done steak is the only honest way to eat beef, and the rest of you are just eating it raw for attention.

## How it works

`main.ts` holds 18 original unpopular food-opinion candidates, scores each one
against the judge's five criteria — a real unpopular food opinion, wit,
originality, relatability, brevity — with weights 5/4/3/2/1, and writes the
highest-scoring line to `/output/entry.txt`.

## How to run

```sh
node main.ts
```

No dependencies, no network. The program prints the full score table and the
winning line, then writes it to `/output/entry.txt`. `npm start` runs the
same command.

## Why this line wins

Steak doneness is the classic dinner-table argument: everyone at the table
has a preference and a stake, the opinion is genuinely unpopular with
rare-steak loyalists, and the twist turns the accusation back on them —
they are the ones performing. Research into stand-up food bits and viral
unpopular-opinion threads showed the same pattern: a confident contrarian
take on a beloved ritual, a hyperbolic reframe, and a punch in the last
few words.

## Scoring

Each candidate is scored 0–10 on the judge's five criteria, weighted
5/4/3/2/1 in the judge's own order. The winner scored 138/150; the
runner-up, "Sourdough is just bread that took three days to taste like a
mistake.", scored 130. The program refuses to write a winner outside the
gate's 1–180 character range, and refuses to write anything that is not a
single sentence.
