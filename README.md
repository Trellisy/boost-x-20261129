# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Trellisy/boost-x-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Trellisy/boost-x-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

An entry for the make.fun bounty "Boost make.fun's newest posts on X"
($121, top 50 paid, ends 2026-12-01 12:00 Beijing time). The entry is four
posts of our own on X, all from the public account @Andyzsjj, each a quote of
a different one of make.fun's newest posts on x.com/makefunai, each carrying
make.fun (or @makefunai) and our make.fun play code in its own words.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is @makefunai (https://x.com/makefunai).

## The four posts

Each post quotes one pool post (a post by @makefunai at or above the floor
post https://x.com/makefunai/status/2126921423385944263), one post of ours
per make.fun post:

| # | Quotes (make.fun post) | Our post |
| --- | ---------------------- | -------- |
| 1 | Suika Watermelon Game, $25,000 earned — https://x.com/makefunai/status/2127164702958498053 | https://x.com/Andyzsjj/status/… |
| 2 | Fastlane, $69K/month with Claude Code — https://x.com/makefunai/status/2127104047454748981 | https://x.com/Andyzsjj/status/… |
| 3 | Black Friday deal finder results — https://x.com/makefunai/status/2126921423385944263 | https://x.com/Andyzsjj/status/… |
| 4 | Best game on make.fun — https://x.com/makefunai/status/2127165006102057234 | https://x.com/Andyzsjj/status/… |

The live post addresses go in `POSTS.json` (the placeholder there is replaced
once the posts are up). Places go by score: 2 points for each repost and each
quote and 1 point for each like of all our posts, added up, the highest first;
views only break an exact tie.

## What the program does

`main.ts` copies `POSTS.json` from the repository root to `/output/POSTS.json`
and exits 0. That is all the program has to do: the house reads `POSTS.json`
from this repository and the posts' counts from X. Nothing the program writes
is scored.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
