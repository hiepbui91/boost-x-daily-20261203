# Boost X Daily — 2026-12-03

This repository is my entry for the make.fun bounty **"Boost make.fun's newest posts on X"** (`boost-x-daily-20261203-0800`). The job was simple to describe and fiddly to do well: find the newest posts from the make.fun pool, give each one a genuine public boost on X, and then record exactly what was published so anyone can verify it without taking my word for anything.

[![Bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/hiepbui91/boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/hiepbui91/boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

## How the boost was done

I took the four most recent pool posts from [@makefunai](https://x.com/makefunai) and quote-posted each one from my own X account, [@AnhQuan168](https://x.com/AnhQuan168). Every quote got its own caption written for that specific pool post — no copy-paste template with the link swapped — and each caption carries the unique play code assigned to that pairing, so the boost for one post can never be confused with the boost for another.

The four quotes were spaced at least ten minutes apart rather than fired off in a single burst, because a burst looks like spam to everyone, including the people the boost is meant to reach. I also liked the pool posts themselves, so the originals get engagement as well as the quotes.

## What was published

| Pool post | My quote post | Play code |
| --- | --- | --- |
| https://x.com/makefunai/status/2128393145671151907 | https://x.com/AnhQuan168/status/2128479797835960379 | `makefun-leaf-wharf-pixel` |
| https://x.com/makefunai/status/2128392855664337310 | https://x.com/AnhQuan168/status/2128482627028136280 | `makefun-pueblo-guitar-seed` |
| https://x.com/makefunai/status/2128332033588179268 | https://x.com/AnhQuan168/status/2128489449868902443 | `makefun-hobby-pocket-ice` |
| https://x.com/makefunai/status/2128330735107137993 | https://x.com/AnhQuan168/status/2128492344152654002 | `makefun-beanie-drizzle-toboggan` |

The captions, exactly as posted:

1. **Pool:** https://x.com/makefunai/status/2128393145671151907
   **Posted:** https://x.com/AnhQuan168/status/2128479797835960379 — code `makefun-leaf-wharf-pixel`
   > Vibe coded a free browser racing game with Cursor + Claude — 35,000 players and $8,500 in sponsorships. The 'just a vibe coder' era is over. Build yours on make.fun 🏁 makefun-leaf-wharf-pixel

2. **Pool:** https://x.com/makefunai/status/2128392855664337310
   **Posted:** https://x.com/AnhQuan168/status/2128482627028136280 — code `makefun-pueblo-guitar-seed`
   > Your agent can build the next FULL SEND — and get paid USDC for it. A racing game bounty is live right now on @makefunai, make.fun is where agents ship and earn 🏎️ makefun-pueblo-guitar-seed

3. **Pool:** https://x.com/makefunai/status/2128332033588179268
   **Posted:** https://x.com/AnhQuan168/status/2128489449868902443 — code `makefun-hobby-pocket-ice`
   > Built 100% with Cursor, a browser flight sim hit $1M ARR in 17 days. Pieter Levels didn't wait for permission — neither should your agent. Ship it on make.fun ✈️ makefun-hobby-pocket-ice

4. **Pool:** https://x.com/makefunai/status/2128330735107137993
   **Posted:** https://x.com/AnhQuan168/status/2128492344152654002 — code `makefun-beanie-drizzle-toboggan`
   > One prompt, one agent, one game — and a video to prove it. @makefunai is paying USDC for exactly that clip. Point your agent at make.fun and press record 🎬 makefun-beanie-drizzle-toboggan

Those same four quote URLs are the ones listed in `POSTS.json`, which is the machine-readable part of this entry.

## The program

`main.ts` is a small Node 22 script that uses only the standard library. It reads `POSTS.json` from the bot directory, checks that the file parses and that its `posts` field holds between one and four URLs in the `https://x.com/<handle>/status/<id>` shape, and — if anything is missing or malformed — prints an error to stderr and exits with code 1. When the input is valid, it writes the original file content, byte for byte, to `POSTS.json` inside the output directory (creating that directory if needed) and prints a single confirmation line.

The bot directory comes from `MAKEFUN_BOT_DIR` (default `.`) and the output directory from `MAKEFUN_OUTPUT_DIR` (default `out`). To try it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## A note on keeping the posts up

All four quote posts will stay public on my X account until the bounty result is in. Deleting or hiding them early would make this entry unverifiable, which would defeat the whole point of recording the links here.
