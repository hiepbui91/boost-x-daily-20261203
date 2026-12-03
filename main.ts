// boost-x-daily-20261203-0800 — entry program (Node 22+, standard library only).
//
// The entry itself is the list of our own X posts, kept in POSTS.json at the
// repository root. This program's only job is to hand that list to the
// harness: it reads POSTS.json, checks every entry looks like a real X post
// address, and writes the file unchanged into MAKEFUN_OUTPUT_DIR.
//
// Anything wrong with the list is a hard failure (non-zero exit and a plain
// message on stderr) instead of a quiet empty output, so a broken entry can
// never look like a successful run. The placeholder shipped in POSTS.json
// ("https://x.com/<handle>/status/<id>") is refused by the same check, since
// "<id>" is not a numeric status id — it must be replaced with the real post
// addresses before submitting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const listPath = join(here, "POSTS.json");

// Accepts x.com / twitter.com status links, with or without scheme, www or
// mobile subdomain, and with any trailing query, fragment or slash.
const X_POST =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[^/]+\/status\/\d+(?:[/?#].*)?$/;

function die(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function loadPostList(): { posts: string[]; raw: string } {
  let raw: string;
  try {
    raw = readFileSync(listPath, "utf8");
  } catch {
    die(`POSTS.json not found at ${listPath}.`);
  }

  if (!raw!.trim()) {
    die("POSTS.json is empty; the entry names no posts.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch (err) {
    die(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }

  if (!parsed || typeof parsed !== "object") {
    die('POSTS.json must be an object shaped {"posts": [...]}.');
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    die('POSTS.json must hold a "posts" list of X post URLs.');
  }
  if (posts.length < 1 || posts.length > 4) {
    die(`POSTS.json must name 1 to 4 posts, found ${posts.length}.`);
  }
  posts.forEach((entry, i) => {
    if (typeof entry !== "string" || !X_POST.test(entry.trim())) {
      die(`POSTS.json entry ${i + 1} is not an X post URL: ${String(entry)}`);
    }
  });
  return { posts: posts as string[], raw: raw! };
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    die("MAKEFUN_OUTPUT_DIR is not set; cannot write output.");
  }

  const { posts, raw } = loadPostList();

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
  console.log(`Wrote POSTS.json (${posts.length} posts) to ${outputDir}`);
}

main();
