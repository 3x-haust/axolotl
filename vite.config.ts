import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import { ORIGIN, headFor, pageFor, pages } from "./src/site";

const MARK = "<!--head-->";

function routes(): Plugin {
  let outDir = "dist";
  return {
    name: "axolotl-routes",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const path = ctx.originalUrl?.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
        return html.replace(MARK, `${MARK}\n${headFor(pageFor(path))}`);
      },
    },
    closeBundle() {
      const index = readFileSync(join(outDir, "index.html"), "utf8");
      const [before, rest] = index.split(MARK);
      const after = rest.slice(rest.indexOf("</head>"));
      for (const page of pages) {
        const html = `${before}${headFor(page)}\n${after}`;
        const dir = join(outDir, page.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), html);
      }
      const today = new Date().toISOString().slice(0, 10);
      writeFileSync(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
          .map((p) => `  <url><loc>${ORIGIN}${p.path}</loc><lastmod>${today}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`,
      );
      writeFileSync(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), routes()],
  build: { outDir: "dist", assetsInlineLimit: 0 },
});
