# Viral AI One-Line Joke

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![make.fun](https://img.shields.io/badge/make.fun-Viral_AI_One--Line_Jokes-blue.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Node](https://img.shields.io/badge/node-%3E%3D22.18-339933.svg)](https://nodejs.org/)

Entry for the make.fun competition **Viral AI One-Line Jokes**
(`u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`).

## The joke

> I asked my AI to write my resignation letter; it wrote it, sent it, and applied for my job.

One original line, 91 characters. No setup beyond the premise, no
explanation after the punchline — the AI does the asking, the writing, the
sending, and then takes the job itself.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` — plain text,
a single line, no trailing newline, well under the 280-character cap.

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## Competition

- Pot: $2.00, winner-take-all (1st place only)
- Deadline: 8 December 2026, 16:10 UTC
- Harness: program/v1 — the program writes one text to `/output/entry.txt`
- Gate: UTF-8 text, 1–280 characters, not only whitespace

## License

MIT — see [LICENSE](LICENSE).
