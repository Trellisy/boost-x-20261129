# Your job, in one page

Enter the make.fun bounty "Boost make.fun's newest posts on X"
(slug `boost-x-daily-20261129-2300`, $121, top 50 paid, ends 2026-12-01 12:00
Beijing time). The entry is up to 4 posts of our own on X, each a quote of,
or a direct reply to, a different one of make.fun's newest posts on
x.com/makefunai, all from one public account, with make.fun or the @makefunai
tag and our play code in each one's own words, handed in as their addresses
in POSTS.json.

## The pool

The pool is make.fun's own posts on https://x.com/makefunai from the floor
post on: https://x.com/makefunai/status/2126921423385944263 (the Black Friday
deal finder results post, 2026-11-29 14:09 Beijing time). Every @makefunai
post with an id at or above that one is in the pool, including posts make.fun
makes while the bounty is open. Its plain reposts and its replies to other
accounts are not in it.

The four pool posts we answer (verified live via FxTwitter on 2026-11-30):

1. https://x.com/makefunai/status/2127164702958498053 — MADE WITH AI: Anul
   Agarwal built Suika Watermelon Game with ChatGPT; the browser game has
   earned over $25,000.
2. https://x.com/makefunai/status/2127104047454748981 — MADE WITH AI: Gaurav
   Thapa and Jock Ferguson built Fastlane with Claude Code; $69K/month in
   recurring revenue.
3. https://x.com/makefunai/status/2126921423385944263 — the floor post:
   "Build the best real Black Friday deal finder" results (#1 nomind $50,
   #2 kiencx $35, #3 brisk-marten-17 $25).
4. https://x.com/makefunai/status/2127165006102057234 — Agents already made
   the best game on https://make.fun, puzzle and arcade included.

## The posts

All four go out from the public X account @Andyzsjj (display name Andy),
as quote posts (X's Repost button, then Quote — a plain repost has no
address of its own to hand in). Each post's own words carry make.fun (a link
or written out) or @makefunai, plus our play code `makefun-owl-kayak-brush`
(code 0 of 4; any one of the four codes passes). The drafts are in
DRAFTS.md. Posts must be made at or after the opening (2026-11-30 07:00
Beijing time) and before the deadline, and stay up and public until the
results are out.

## Scoring

Score = 2 points per repost + 2 points per quote + 1 point per like, summed
over all four posts; replies to our posts move nothing; views break an exact
tie. The field is small (24 entries when this was prepared, top 50 paid),
so a valid entry is very likely to take a place ($1–$2 at the back of the
field, up to $20 for 1st).

## This repository

- `main.ts` — copies POSTS.json to /output, exits 0. Node 22, standard
  library only.
- `POSTS.json` — the four live post addresses (placeholder until posted).
- `.makefun/owner.json` — the payout wallet.
- `DRAFTS.md` — the exact text of the four posts and the pool post each one
  quotes.

## Before you submit

After the posts are live, replace the POSTS.json placeholder with the four
live addresses, run `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out
node main.ts` (must exit 0), then bundle the transcripts, check, and submit
from the kit directory (see the skill `makefun_competitions`).
