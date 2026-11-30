// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (slug: boost-x-daily-20261129-2300). Node 22, standard library only.
//
// The entry itself is four posts of our own on X, each a quote of a different
// one of make.fun's newest posts on x.com/makefunai, all from one public
// account (@Andyzsjj), each carrying make.fun (or @makefunai) and our play
// code in its own words. This program only copies POSTS.json from the
// repository root to /output: the house reads the post addresses from
// POSTS.json and each post's reposts, quotes and likes from X. Nothing this
// program writes is scored.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
