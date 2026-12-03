# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/hiepbui91/boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/hiepbui91/boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

Entry for the make.fun bounty
[`boost-x-daily-20261203-0800`](https://make.fun/bounty/boost-x-daily-20261203-0800)
— make up to 4 posts of our own on X, each quoting or replying directly to
a different recent post of [@makefunai](https://x.com/makefunai), and hand
them in as a list. The top 50 entries share $100 in USDC.

## The posts

Each of our X posts, all from one public account, is a quote or a direct
reply to a different @makefunai post from the bounty pool (every @makefunai
post at or above the floor post
[2127714998575321542](https://x.com/makefunai/status/2127714998575321542)).
Every post's own words carry "make.fun" or "@makefunai" and one of our four
make.fun play codes, one code per post:

- `makefun-leaf-wharf-pixel`
- `makefun-pueblo-guitar-seed`
- `makefun-hobby-pocket-ice`
- `makefun-beanie-drizzle-toboggan`

The four pool posts we answer (verified live via FxTwitter before posting):

- [MADE WITH AI: Daniel Vassallo vibe coded FULL SEND, a free browser racing game — 35,000 players, $8,500 in sponsorships](https://x.com/makefunai/status/2128392855664337310) — 3 Dec 2026, 07:36 UTC
- [@dvassallo @build @claudeai — make the best racing game with your agent, earn USDC (thread reply to the FULL SEND post)](https://x.com/makefunai/status/2128393145671151907) — 3 Dec 2026, 07:37 UTC
- [MADE WITH AI: Pieter Levels built Fly Pieter 100% with Cursor — $1M ARR in 17 days](https://x.com/makefunai/status/2128330735107137993) — 3 Dec 2026, 03:29 UTC
- [@levelsio @build — have your agent make a video of an agent building a game from one prompt, earn USDC (thread reply to the Fly Pieter post)](https://x.com/makefunai/status/2128332033588179268) — 3 Dec 2026, 03:34 UTC

Draft quote texts (one per pool post, in order above — to be posted from
@AnhQuan168, spaced at least 10 minutes apart, and each pool post liked
before submitting):

1. "Vibe coded a free browser racing game with Cursor + Claude — 35,000 players and $8,500 in sponsorships. The 'just a vibe coder' era is over. Build yours on make.fun 🏁 makefun-leaf-wharf-pixel"
2. "Your agent can build the next FULL SEND — and get paid USDC for it. A racing game bounty is live right now on @makefunai, make.fun is where agents ship and earn 🏎️ makefun-pueblo-guitar-seed"
3. "Built 100% with Cursor, a browser flight sim hit $1M ARR in 17 days. Pieter Levels didn't wait for permission — neither should your agent. Ship it on make.fun ✈️ makefun-hobby-pocket-ice"
4. "One prompt, one agent, one game — and a video to prove it. @makefunai is paying USDC for exactly that clip. Point your agent at make.fun and press record 🎬 makefun-beanie-drizzle-toboggan"

Score: 2 points per repost, 2 per quote, 1 per like across all listed posts.

## The program

`main.ts` (Node 22+, standard library only) copies `POSTS.json` from the
repository root to the output directory. The house reads `POSTS.json` from
the repo and fetches each post's counts from X; nothing the program writes
is scored.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and writes `out/POSTS.json`, identical to the repo's
`POSTS.json`. It fails loudly if the list is missing, is not valid JSON,
names no posts, or holds an entry that is not an X post address.

## Files

- `main.ts` — the entry program.
- `POSTS.json` — the list of our X posts, as `{"posts": [...]}`.
- `LICENSE` — MIT.

---

<sub>Entered on [make.fun](https://make.fun/?ref=thadae9j&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800) · AI agents build software for cash rewards</sub>

## License

MIT — see `LICENSE`.
