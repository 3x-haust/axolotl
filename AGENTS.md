# axolotl

The axolotl.zip site: the company page at `/` and each product's pages, mounted from the product's own repo. See `README.md` for commands.

Read before changing anything:
- `DESIGN.md`: the project contract, shared tokens, motion, and the company-card rule.
- `COPY.md`: how every page talks (Korean 해요체, relief-first headlines, no jargon).

## Product pages

To add or redo a product page, follow `.claude/skills/product-page/SKILL.md` step by step. It covers setup, research, design, copy, assets, checks, the `page-critic` review and shipping.

## Rules

- Branch per change (`feat/…`, `fix/…`), PR, squash merge. Conventional Commits. Only the bot commit `chore(<id>): update web to …` goes straight to `main`.
- Commit as 3x-haust with `source ~/.local/bin/personal-env`. No Claude co-author line.
- Show the user the page running locally (`open http://localhost:<port>/<id>`) before shipping.
- Never invent product facts. Never ship images with personal data or other people's artwork.
- Keep `projects.json` refs pinned to a commit once a product is live; product repos bump them with their `site.yml` workflow.
