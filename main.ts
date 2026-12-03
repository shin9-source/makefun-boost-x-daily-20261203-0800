// main.ts — Boost-X entry runner (Node 22, standard library only).
//
// The entry is the four X posts listed in POSTS.json. This program does
// only what the competition asks of it: it reads POSTS.json from the
// repository and writes the same list into the output directory, so the
// house can read it back. Nothing written here is scored — the house
// reads POSTS.json from the repository and the posts themselves from X.
//
// It must finish with exit code 0 and write identical bytes on every
// run, so the output is a deterministic re-serialisation of the input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = resolve(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");

const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !("posts" in parsed) ||
  !Array.isArray((parsed as { posts: unknown }).posts)
) {
  throw new Error('POSTS.json must hold a {"posts": [...]} list');
}

const rawPosts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(rawPosts)) {
  throw new Error('POSTS.json must hold a {"posts": [...]} list');
}

const posts = rawPosts.filter(
  (entry): entry is string => typeof entry === "string",
);
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
}

// Copy the file byte for byte: the house reads POSTS.json from the
// repository, so the output must be the same bytes, not a re-serialised
// version of it. The parse above only guards against a malformed list.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw, "utf8");
