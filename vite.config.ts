import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import { ORIGIN, headFor, pageFor, pages } from "./src/site";

const MARK = "<!--head-->";
const END = "<!--/head-->";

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
        return html.replace(MARK, `${MARK}\n${headFor(pageFor(path))}\n${END}`);
      },
    },
    closeBundle() {
      const index = readFileSync(join(outDir, "index.html"), "utf8");
      const start = index.indexOf(MARK);
      const end = index.indexOf(END);
      if (start < 0 || end < 0) throw new Error("head markers missing in index.html");
      for (const page of pages) {
        const html = `${index.slice(0, start + MARK.length)}\n${headFor(page)}\n${index.slice(end)}`;
        if (!html.includes('type="module"')) throw new Error(`no app script in ${page.path}`);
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
