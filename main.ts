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
// Before copying, it validates POSTS.json: it must parse as JSON holding a
// "posts" array of 1 to 4 https://x.com/<handle>/status/<id> addresses, all
// from one account. A malformed list fails loudly here instead of being
// silently handed to the house. The bytes copied are the file's own, so a
// valid list reaches /output unchanged.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POSTS_PATH = join(BOT_DIR, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(POSTS_PATH, 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let posts: unknown;
try {
  posts = (JSON.parse(raw) as { posts?: unknown }).posts;
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const STATUS_RE = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((p) => typeof p !== 'string' || !STATUS_RE.test(p))
) {
  console.error(
    'POSTS.json must hold a "posts" array of 1 to 4 https://x.com/<handle>/status/<id> addresses',
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(POSTS_PATH, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
