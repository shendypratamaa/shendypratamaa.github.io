// Draws src/app/opengraph-image.png, the preview shown when the site is shared.
// Reuses the name drawing from the built page, so run `pnpm build` first.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = resolve(import.meta.dirname, "..");
const page = readFileSync(join(root, "out/index.html"), "utf8");
const content = readFileSync(join(root, "src/lib/content.ts"), "utf8");

function find(text, pattern) {
  const match = text.match(pattern);
  if (!match) throw new Error(`Not found: ${pattern}`);
  return match[1] ?? match[0];
}

const drawing = find(page, /<svg viewBox="0 0 768 488"[\s\S]*?<\/svg>/);
const htmlClass = find(page, /<html[^>]*class="([^"]*)"/);
const styles = [...page.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)]
  .map(([, href]) => `<link rel="stylesheet" href="${pathToFileURL(join(root, "out", href))}">`)
  .join("");
const name = find(content, /name: "([^"]+)"/);
const title = find(content, /title: "([^"]+)"/);
const portrait = pathToFileURL(join(root, "src/assets/portrait.webp"));

const html = `<!doctype html><html class="${htmlClass}"><meta charset="utf-8">${styles}
<style>
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; }
  .drawing { position: absolute; top: 10px; left: 210px; width: 780px; }
  .drawing svg { display: block; width: 100%; overflow: visible; }
  .bar { position: absolute; inset: auto 0 0; display: flex; align-items: center; gap: 32px;
    padding: 24px 64px; border-top: 1px solid var(--border); background: var(--background); }
  .bar img { width: 112px; height: 112px; border-radius: 50%; background: #d4d4d4; box-shadow: 0 0 0 1px var(--line); }
  .name { font-size: 48px; line-height: 1.15; font-weight: 500; letter-spacing: -0.025em; }
  .title { font-size: 28px; color: var(--muted-foreground); }
</style>
<body><div class="drawing">${drawing}</div>
<div class="bar"><img src="${portrait}"><div><div class="name">${name}</div><div class="title">${title}</div></div></div>
</body></html>`;

const work = mkdtempSync(join(tmpdir(), "share-image-"));
try {
  writeFileSync(join(work, "card.html"), html);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      `--user-data-dir=${join(work, "profile")}`,
      "--allow-file-access-from-files",
      "--hide-scrollbars",
      "--window-size=1200,630",
      "--virtual-time-budget=3000",
      `--screenshot=${join(root, "src/app/opengraph-image.png")}`,
      pathToFileURL(join(work, "card.html")).href,
    ],
    { stdio: "ignore" },
  );
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
