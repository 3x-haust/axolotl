# axolotl

The axolotl.zip site: the Axolotl company page at `/`, and each product's pages mounted from its own repo (Presto at `/presto`).

Stack: React, TypeScript, styled-components, zustand and motion, built with Vite.

- `npm run dev`: links the projects in `projects.json` and starts a local server.
- `npm run build`: fetches the projects, type checks, builds into `dist/` and writes per-page HTML.
- `npm run assets`: redraws the company tab icons and share image into `public/`.

To add a product, see `DESIGN.md`.
