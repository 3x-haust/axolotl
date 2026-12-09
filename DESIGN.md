# Design system

The site holds the company page and one page set per project. Design values live in `src/design/`, in two layers.

## 1. Shared foundation: `src/design/foundation.ts`

Every page uses these.

- `fonts`: `text`, `display` and `mono`. System fonts only, no web fonts.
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

## 2. One set per project

| Project | File | How it is used |
| --- | --- | --- |
| Axolotl | `src/design/axolotl.ts` | `light` / `dark` objects, given to styled-components `ThemeProvider` (`p.theme.ink`, ...) |
| Presto | `src/design/presto.ts` | `prestoLight` / `prestoDark` turned into CSS variables (`var(--ink)`, ...) on the Presto root |

A project set owns its page colours, panels, buttons, gradients and its own extra tokens.

Light and dark must both work. The scheme comes from the user's choice in `usePrefs`, read through `useTheme().scheme`, not from the media query.

Common names to reuse:
- `page` and `panel` for backgrounds.
- `ink`, `ink-2` and `ink-3` for text, strong to faint.
- `line` for hairlines.
- `ok` for good status.

Avoid:
- coloured side bars or thick coloured top borders on cards. Use dots or background tone.
- AI-sounding copy. Write short, plain sentences with concrete examples.

## 3. Pages, icons and link previews: `src/site.ts`

- `projects`: the name, tab icon, touch icon and theme colour for each project.
- `pages`: the path, title and description (ko and en), share image and structured data for each page.

At build time, `vite.config.ts` uses this to:
- write `dist/<path>/index.html` with that page's own head, so link previews work without JavaScript;
- write `sitemap.xml` and `robots.txt`.

When you move between pages in the browser, `src/head.ts` updates the title, tab icon and meta tags.

## Adding a project

1. Add its tokens in `src/design/<id>.ts`.
2. Add its components in `src/<id>/`. Load it lazily in `App.tsx`, like Presto.
3. Add the project and its pages in `src/site.ts`, and add the route in `App.tsx`.
4. Add its icons and share image in `scripts/brand-assets.mjs`, then run `npm run assets`. This writes `public/icons` and `public/og`.
5. Add a card for it on the company page (`src/components/Work.tsx`).

## Serving

The deploy platform starts the site with `npx serve -s dist`. A plain `serve -s` sends every path to the root page. So `server/` puts a small local `serve` command in its place that:
- serves `dist/<path>/index.html` for each path;
- compresses text files with brotli or gzip;
- caches `/assets` for a year;
- returns 404 for unknown paths.
