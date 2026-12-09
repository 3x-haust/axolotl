# axolotl-site

Static site for axolotl.zip: the company page at `/` and the Presto site at `/presto/`.

- `index.html`, `style.css`, `img/`: the company page, built by Vite.
- `public/presto/`: the built Presto site, copied as is.
- `scripts/sync-presto.sh` rebuilds the Presto site and copies it into `public/presto/`.
