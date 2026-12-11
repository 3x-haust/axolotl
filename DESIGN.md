# Design system

The site holds the company page and mounts one page set per product. The foundation is shared by all; each product adds its own tokens on top.

## 1. Shared foundation: `src/design/foundation.ts`

Every page uses these.

- `fonts`: `text`, `display` and `mono`. System fonts for the company pages. A product page may self-host one display face (see below).
- `radius`: `sm` 8, `md` 14, `lg` 20, `xl` 28, `pill` 999.
- `breakpoints`: `phone` 640, `tablet` 960, `desktop` 1180.
- `ease`: `[0.22, 1, 0.36, 1]`, one curve for all motion.
- `motionPresets`: use these instead of writing new numbers.
  - `page`: fades in when you change pages.
  - `enter(i)`: plays on first load, delayed in order by `i`.
  - `rise`: a section rises 24px as it scrolls into view.
  - `item(i)`: list items appear one after another.
- `cssVars(tokens)`: turns a token object into CSS custom properties.

Motion rules:
- Keep it short and soft: move 12–24px over 0.45–0.9s, and play it once.
- Honour reduced motion. The app wraps everything in `MotionConfig reducedMotion="user"`.

## 2. Projects plug in

Each product keeps its web pages in its own repo. This site pulls them in at build time and mounts them. To add a project you change no component here: you add one line to `projects.json`.

```json
[{ "id": "presto", "repo": "3x-haust/presto", "dir": "site", "ref": "<commit or branch>" }]
```

`scripts/projects.mjs` (run by `dev` and `build`) fills `projects/<id>`:
- If the repo sits next to this one (for example `~/Personal/presto/site`), it links that folder, so local edits show up live.
- Otherwise it does a shallow, sparse clone of `repo@ref`, which is what the deploy server does.
- `PROJECTS_REMOTE=1` forces the clone. `PROJECT_<ID>_DIR` points one project at any folder.

A project folder must contain:

| Path | What |
| --- | --- |
| `project.json` | `id`, `name`, `mount` (for example `/presto`), `color`, `icon`, `card` (the company-page card; `card.stage` sets its background per colour mode, otherwise the company gradient), `links` (footer), `pages` (path, title, description, image (one file, or `[ko, en]`), imageAlt, schema; ko/en). Every page also has an English address, `?lang=en`, with its own share card |
| `src/index.tsx` | `export const routes: ProjectRoutes`, a map from the path under the mount (`""` is the first page) to a component |
| `public/` | Static files, served at `/projects/<id>/` (icons, share images, card shots) |

From that alone, the site does the rest:
- the route, loaded lazily as its own chunk;
- per-page HTML with title, description, share image, tab icon and JSON-LD;
- the sitemap entry;
- the card under 「만드는 것」;
- the footer links.

Project code imports shared pieces only from `@axolotl/kit` (`src/kit/`). That is the whole interface:
- `Link`, `useRoute`;
- `usePrefs` (language, colour mode);
- the foundation tokens and motion presets;
- the `ProjectManifest` and `ProjectRoutes` types.
- `trackFilm("play" | "complete")`, for an intro film played with sound and watched to the end.

Analytics needs little from project code. Every event carries `product` (the project id, `axolotl` for the company pages) and `source` (where the visit came from: `threads`, `x`, `github`, `google`, `naver`, another site's host, `direct`; a link's `utm_source` wins over the referrer). A download link carries `data-download="mac" | "windows" | "linux" | "ios" | "android"` and is counted as `download_click`; a link to `https://github.com/...` is counted as `github_click`. Nothing else is counted without consent, so don't add events for other clicks.

React, styled-components and motion come from this site. Each project keeps its own design tokens in its repo (Presto: `site/src/design.ts`), built on the foundation. It must follow the user's colour choice (`useTheme().scheme`), not the media query.

Each product page looks like its own product, not a copy of another one (Ondra is built like its canvas, Presto like its vault). Only the footer and the consent dialog are shared.

Pages must not share a template. The default every agent falls into is: off-white page, bold sans headline on the left or centred, grey paragraph, pill buttons, an illustration on the right, two buttons of equal weight. Don't. Each page picks its own answer on every axis below and no two products pick the same set:
- Typeface: the biggest AI tell is an unchosen default gothic (system sans, Pretendard, Noto Sans KR, Inter) set huge, heavy and tight. Each product chooses one display face for its headline and keeps body text in the system face. No two products share a display face. Self-host it from the product's `public/fonts/` as a subset woff2, open licence only (OFL), with `font-display: swap`. Build it with `site/scripts/font.sh` + `font.env` (copy from Orbit): it subsets to every character in `src/` and `project.json`. Never subset to a hand-kept glyph list: a copy edit then falls back to another font mid-word and the weights look mixed. Rerun it after every copy change. Taken: OMD Gowun Batang (serif), Mimikyu IBM Plex Sans KR, GitDB Black Han Sans, tavi none (system SF Rounded), Orbit Do Hyeon, Wallpaper Hahmlet.
- Page colour: light paper, white, near-black, or the product's own colour filling the page.
- Layout: full-bleed media, type-only, document/editorial grid, an app surface that is the page.
- Signature: one interaction only this product would have (Orbit's ring opens where you click; tavi types itself).

The signature must not get in the way. One focal point per screen, a clear order (headline, then the proof, then details), and no effect that follows the pointer across the whole page or repeats in every section. A concept that makes the page annoying to read has failed, however clever it is.

The company-page card keeps one shape for every product: the company gradient's layout (one colour spreading from the bottom left, another from the top right, a soft three-stop wash underneath), recoloured per product in `card.stage`, light and dark. Copy the layout and stops exactly; change only the two colours. No extra layers, grids or patterns. How to pick them:

1. Main colour (bottom left): the product's own colour, from its icon or logo (Ondra: the blue of its logo dot).
2. Partner colour (top right): goes with the main colour and doesn't repeat another product's pair. Taken so far: Presto mint + lavender (the default), Ondra blue + peach.
3. Light: both pastel, very light and low in saturation, so the company ink stays easy to read. The wash underneath mixes the two very faintly.
4. Dark: the same two colours at 20–30% alpha over a near-black wash.
5. Shoot 2–3 candidates next to the Presto card, light and dark, and pick by looking.

Card shots (`card.shot`) are 2x for retina: 2160px wide.

## 3. Company tokens: `src/design/axolotl.ts`

`light` and `dark` objects for the company page, given to styled-components `ThemeProvider` (`p.theme.ink`, ...). Common names to reuse in every project:
- `page` and `panel` for backgrounds;
- `ink`, `ink-2` and `ink-3` for text;
- `line` for hairlines;
- `ok` for good status.

Avoid:
- coloured side bars or thick coloured top borders on cards. Use dots or background tone;
- AI-sounding copy. Follow `COPY.md`.

## 4. Head, icons and link previews

`src/site.ts` turns the company page and every project manifest into a page list. At build time, `vite.config.ts` writes `dist/<path>/index.html` with that page's own head, copies each project's `public/` to `dist/projects/<id>/`, and writes `sitemap.xml` and `robots.txt`. In the browser, `src/head.ts` swaps the title, icon and meta tags when you move between pages. Company icons and share images come from `npm run assets` (`scripts/brand-assets.mjs`).

## 5. Prerendered pages

So a page shows before its JavaScript arrives, `scripts/prerender.mjs` (run by `build`) renders every page in Node and puts the result in its HTML. Each page holds one copy per language and colour (and per mode button on the company page); a small script in the head picks the one that matches the visitor's saved choice or system setting. When the app starts it draws the same page over it.

- What is on screen when the app starts stays still. Entrance animations play on later page changes, and scroll reveals still play for anything below the first screen.
- Videos are prerendered with their poster only, so nothing downloads twice.
- A project's chunk is preloaded in its page's HTML.

For project code this means: don't touch `window`, `document`, `localStorage` or `navigator` when a module loads or while rendering. Read them in effects. A page that can't render in Node fails the build.

## Serving

The deploy platform starts the site with `serve -s dist`, which would send every path to the root page. `server/link.mjs` (run after the build) swaps in `server/serve.mjs`, which:
- serves `dist/<path>/index.html` for each path;
- compresses text with brotli or gzip;
- caches `/assets` for a year;
- returns 404 for unknown paths.

`ref` pins the exact commit that gets deployed. Presto's repo has an Action (`.github/workflows/site.yml`): when `site/` changes on main, it writes the new commit here and pushes, and that push deploys. It uses the deploy key "presto site bump" on this repo, stored as `AXOLOTL_DEPLOY_KEY` in the Presto repo. Copy the same workflow into a new product's repo.
