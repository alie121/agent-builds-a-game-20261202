// Entry for post-x-the-agent-builds-a-game-from-20261202-0800 (Node 22, stdlib only).
// The post itself is the entry: this program only hands its address in.
// It reads POST.json from the repository root, checks it names a real X post
// address, and copies it to /output/POST.json, where the gate reads it.
// Run locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_RE = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

let post: { url?: unknown };
try {
  const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
  post = JSON.parse(raw) as { url?: unknown };
} catch (err) {
  console.error(`POST.json could not be read: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post.url !== 'string' || !POST_RE.test(post.url)) {
  console.error('POST.json must name an X post: https://x.com/<handle>/status/<id>');
  process.exit(1);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
