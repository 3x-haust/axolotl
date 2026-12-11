# axolotl

The axolotl.zip site: the Axolotl company page at `/`, and each product's pages mounted from its own repo (Presto at `/presto`).

Stack: React, TypeScript, styled-components, zustand and motion, built with Vite.

- `npm run dev`: links the projects in `projects.json` and starts a local server.
- `npm run build`: fetches the projects, type checks, builds into `dist/` and writes per-page HTML with the page already drawn in it.
- `npm run assets`: redraws the company tab icons and share image into `public/`.

To add a product, see `DESIGN.md`.

## Changes

Every change goes on a branch named for the feature (`feat/…`, `fix/…`), then a pull request, squash-merged into `main`. Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org) (`feat(footer): …`, `fix: …`, `chore: …`). The only direct push to `main` is the bot commit that pins a project version (`chore(presto): update web to …`).
