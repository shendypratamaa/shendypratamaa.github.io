# Portfolio website

**Live site:** https://shendypratamaa.github.io/

The portfolio of Shendy Pratama, built with Next.js (static export), Tailwind CSS, shadcn/ui and Motion. The design is inspired by [chanhdai.com](https://chanhdai.com). The code is written for this project.

## Run it

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.

`pnpm build` writes the static site to `out/`. To publish it to GitHub Pages, run `pnpm run publish-site`. It builds the site and pushes it to the `gh-pages` branch.

## Change the content

All text, jobs, projects and links are in `src/lib/content.ts`.

To make the portrait from a new photo (macOS, needs Python with OpenCV):

```sh
swift scripts/cutout.swift photo.jpg mask.png
python3 scripts/portraits.py photo.jpg mask.png src/assets
```

The crop positions in `portraits.py` fit the current photo.

To redraw the preview image shown when the site is shared (needs Google Chrome):

```sh
pnpm build
node scripts/share-image.mjs
```
