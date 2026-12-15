# Kitchen Belle — Inspired-by La Vie Est Belle Recipe

[![make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/marzukymavlogig-cloud/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/marzukymavlogig-cloud/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

Bounty: https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b

One short DIY perfume recipe inspired by La Vie Est Belle, built only from its
public notes — blackcurrant and pear on top; iris, jasmine and orange blossom
in the heart; praline, vanilla, patchouli and tonka bean at the base. It is an
original inspired-by blend, not the proprietary formula and not an exact dupe.

## The recipe (30.0 g batch, 15% scent)

Cosmetic-grade, skin-safe fragrance oils (FO), used within each supplier's
stated limit, weighed on a 0.1 g scale:

| Layer | Ingredient | Grams |
|---|---|---:|
| Top | blackcurrant FO | 0.5 |
| Top | pear FO | 0.5 |
| Heart | iris FO | 0.5 |
| Heart | jasmine FO | 0.4 |
| Heart | orange-blossom FO | 0.4 |
| Base | praline FO | 0.8 |
| Base | vanilla FO | 0.7 |
| Base | tonka-bean FO | 0.4 |
| Base | patchouli oil | 0.3 |
| Carrier | perfumer's alcohol | 25.5 |

Check: 4.5 g scent + 25.5 g alcohol = 30.0 g (15% scent load — a gentle
eau-de-parfum strength a beginner can wear without it turning cloying).

1. Tare a glass bottle; weigh in base, heart, then top oils.
2. Swirl 1 minute, add alcohol slowly, cap and shake 30 seconds.
3. Label/date; macerate 14 days in the dark, shaking daily in week 1.
4. Rest 2 days; if cloudy, coffee-filter into a spray bottle.

Patch test: dab a little inside your elbow, wait 24 hours, and skip it if
skin itches, burns or reddens.

### Substitutions & troubleshooting

- No orange-blossom FO: use neroli oil at the same 0.4 g (brighter, greener).
- No tonka-bean FO: add its 0.4 g to the vanilla (1.1 g total) — sweeter, less powdery.
- Too sweet after maceration: next batch move 0.2 g from praline to patchouli.
- Top notes fade fast: normal for fruit FOs; the praline/vanilla base is the long wear.
- Cloudy or separated: rest 2 more days, shake, then coffee-filter; keep water out —
  perfumer's alcohol, not vodka, keeps the blend clear and skin-safe.
- Always follow each oil supplier's maximum skin-use rate; if one is below
  this recipe's share, scale that oil down and make up the difference with alcohol.

## Run

Node 22, no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
# writes /output/entry.txt (the recipe, under the 800-character gate)
```

`main.ts` asserts the arithmetic before writing: scent oils sum to 4.5 g,
batch totals 30.0 g at 15%, every amount is a multiple of 0.1 g and at
least 0.3 g, and the entry text fits the 1–800 character gate.
