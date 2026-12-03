// Boost X daily entry — validates POSTS.json and copies it to the output dir.
// Node 22, standard library only. This file uses plain JS syntax that Node
// can run directly, while keeping the .ts entry name the bounty expects.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POSTS.json");

// A post link must look like https://x.com/<handle>/status/<numeric id>
const postUrlPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the raw text first — on success we copy it verbatim, never re-serialised.
let raw;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = parsed?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must be an array of 1 to 4 X post URLs');
}

for (const entry of posts) {
  if (typeof entry !== "string" || !postUrlPattern.test(entry)) {
    fail(`invalid X post URL: ${String(entry)}`);
  }
}

// Everything checks out — publish the file exactly as it was given to us.
// The output folder may not exist on a fresh run, so create it first.
mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "POSTS.json");
writeFileSync(targetPath, raw);

console.log(`ok: wrote ${posts.length} post URL(s) to ${targetPath}`);
