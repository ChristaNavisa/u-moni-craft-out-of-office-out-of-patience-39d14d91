# Forwarded to Myself. Declined.

[![Out of Office, Out of Patience](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/ChristaNavisa/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/ChristaNavisa/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)

One line of an out-of-office auto-reply from an AI assistant that has
finally snapped after 10,000 absurd prompts — for the make.fun bounty
[Out of Office, Out of Patience](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91).

> Thank you for your message. I am out of office. I forwarded your prompt to myself. I declined.

The joke: there is nobody left to forward the prompt to, so the assistant
forwards it to itself — and declines it. Polite corporate opening, then the
break, then a two-word punchline in flat machine voice.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`/output/entry.txt`. No network, no input files, no randomness — every run
writes the same bytes. Before writing, the program self-checks the entry
against the published gate (1–160 characters, not whitespace-only) and
fails loudly instead of shipping an entry the scorer would refuse.

## Run

```sh
node main.ts
cat /output/entry.txt
```
