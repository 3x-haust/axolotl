---
name: product-page
description: Add or redo a product's page on axolotl.zip (a site/ folder in the product's own repo, mounted by this repo). Use when asked to make, redesign, re-copy or ship a product page, or to add a product to the company page.
---

# Product page

A product page lives in the product's repo (`site/`, or another folder when `site/` is taken, e.g. gitdb uses `web/`) and this repo mounts it. Read `DESIGN.md` (contract, card rule) and `COPY.md` (voice) first. Presto (`../presto/site`) and Ondra (`3x-haust/ondra` `site/`) are the reference pages.

## 1. Set up

- Personal GitHub: run `source ~/.local/bin/personal-env` before git/gh (the company login has no access).
- Clone the product next to this repo (`~/Personal/<RepoName>`), branch `feat/site`. `scripts/projects.mjs` links `../<RepoName>/<dir>`; if you work from a worktree, symlink the repos next to it.
- Add `{ "id", "repo", "dir", "ref": "main" }` to `projects.json` on a branch here.
- One dev server for everything: `npm run dev -- --port 4190`, then `open http://localhost:4190/<id>` so the user can watch.

## 2. Learn the product

Read the maker's own pitch first: their Threads posts about it (Aside u0 browser, @3xhaust_; most-liked first), the README tagline and the GitHub description. Then the README (both languages), docs, release notes and the source that backs each claim. Write down: who it is for, the one annoying moment it removes, 3–6 real features, install steps, requirements, licence, real numbers with their source file. Never invent features, numbers, quotes or download links. Check repo images for personal data (phone numbers, birthdays, names, other people's art) before using them.

## 3. Design

- Its own look, taken from the app itself (icon, UI colours, materials). Never a copy of Presto's or Ondra's layout. Follow DESIGN.md's anti-template axes (typeface family, page colour, layout, signature interaction) and put your hero next to every other product's hero before you call it done: if it could swap names with one of them, redo it.
- The hero shows the product doing its thing: a real screenshot, a recording, or a faithful HTML/SVG rebuild driven by real data (tavi's demo replays real engine output). No fake UI.
- Light and dark both designed; follow `useTheme().scheme`. Ko and en both written. 1440 / 960 / 390 widths.
- Foundation fonts, radius, ease and motion presets only. Short soft motion, once. Reduced motion honoured.
- Company card: `card.stage` follows the colour-picking steps in DESIGN.md (product colour bottom left, a partner colour no other card uses top right, pastel, dark at 20–30%, pick from candidates shot next to Presto's card). No other gradient shapes, grids, patterns or saturated washes.
- Banned: coloured side bars or thick top borders on cards, gradient blobs as filler, emoji, icon-grid feature walls.

## 4. Write

Follow `COPY.md`. Headline = what stops being annoying, 해요체. Then one plain line saying what it is. Then real moments.

## 5. Assets

`site/scripts/share-images.mjs` draws `public/og/home.png` (1200x630), `icon.svg` (mark only, transparent, follows the scheme), `icon-32.png`, `icon-180.png`, `card-light.webp`, `card-dark.webp` (2160x1400, 2x for retina; `card.shot` width/height stay 1080x700). Load playwright-core with `createRequire(resolve(site, "../../axolotl/package.json"))`. If its bundled Chromium version is missing, pass the cached one (`~/Library/Caches/ms-playwright/chromium-*/…`) as `executablePath`. Video goes in `src/` as mp4 (the server sends `video/mp4` with byte ranges).

## 6. Check

- `npx tsc --noEmit` in this repo: zero errors.
- Screenshot every section at 1440 and 390, light and dark, ko and en. Look at each one. Also the company card at `/`.
- Run the `page-critic` agent on the screenshots and fix what it finds. Repeat until it has nothing big.
- `npm run build` here, then `PORT=4298 node server/serve.mjs dist` and curl every page for 200.

## 7. Ship

Show the user the local pages first and wait for their OK. Then:
1. Product repo: add `.github/workflows/site.yml` (copy Presto's, change the id and the path filter). It needs the secret `AXOLOTL_DEPLOY_KEY`: a write deploy key on `3x-haust/axolotl`, private half stored in the product repo (`gh secret set AXOLOTL_DEPLOY_KEY -R 3x-haust/<repo> < key`). Never commit the key.
2. Product repo: commit `feat(site): …` as 3x-haust, no Claude co-author line, PR, squash merge.
3. This repo: PR with the `projects.json` line pinned to the merged commit, squash merge. Main deploys automatically.
4. Check `https://axolotl.zip/<id>` and the card on `/` once the deploy is live.

Renaming a product repo breaks its deploy link; update `projects.json` and the workflow together.
