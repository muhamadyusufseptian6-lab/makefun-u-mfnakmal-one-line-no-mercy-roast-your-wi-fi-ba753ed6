# One Line, No Mercy: Roast Your Wi-Fi

[![One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/muhamadyusufseptian6-lab/makefun-u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/muhamadyusufseptian6-lab/makefun-u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

One line, at most 180 characters, roasting my own Wi-Fi network and the way it keeps betraying me.

## The line

> My Wi-Fi only works in a two-square-foot corner by the fridge, so I pay full rent and live on a welcome mat — my bedroom is now just storage.

141 characters, one line, first person, specific: the Wi-Fi only works in one tiny corner, so the rest of the flat I pay for is unusable.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, else `/output`, else a local `output/` dir). It is fully deterministic — no randomness, no clock, fixed output — and guards the gate itself: 1–180 characters, one line, not only whitespace.

## Run

```sh
node main.ts
```

## Test

```sh
node test.mjs
```

`test.mjs` checks the kit requirements: 1–180 characters, single line, exact match with the winning line, no forbidden words, and byte-identical output across two runs.

---

515temp1
