import { cpSync, createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import type { ProjectManifest } from "./src/kit/types";
import { ORIGIN, createSite, headFor, pageUrl } from "./src/site";

const root = import.meta.dirname;
const projectsDir = join(root, "projects");
const MARK = "<!--head-->";
const END = "<!--/head-->";

function readManifests(): ProjectManifest[] {
  if (!existsSync(projectsDir)) return [];
  return readdirSync(projectsDir)
    .map((id) => join(projectsDir, id, "project.json"))
    .filter((file) => existsSync(file))
    .map((file) => JSON.parse(readFileSync(file, "utf8")));
}

const types: Record<string, string> = { ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".gif": "image/gif", ".mp4": "video/mp4", ".webm": "video/webm" };

function sitePlugin(): Plugin {
  let outDir = "dist";
  let ssr = false;
  return {
    name: "axolotl-site",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
      ssr = Boolean(config.build.ssr);
    },
    configureServer(server) {
      server.middlewares.use("/projects", (req, res, next) => {
        const [id, ...rest] = decodeURIComponent((req.url || "").split("?")[0]).replace(/^\//, "").split("/");
        const base = join(projectsDir, id, "public");
        const file = normalize(join(base, ...rest));
        if (!file.startsWith(base) || !existsSync(file) || !statSync(file).isFile()) return next();
        res.setHeader("Content-Type", types[extname(file)] || "application/octet-stream");
        createReadStream(file).pipe(res);
      });
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const path = ctx.originalUrl?.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
        const site = createSite(readManifests());
        return html.replace(MARK, `${MARK}\n${headFor(site.pageFor(path))}\n${END}`);
      },
    },
    closeBundle() {
      if (ssr) return;
      const manifests = readManifests();
      const site = createSite(manifests);
      for (const m of manifests) {
        const pub = join(projectsDir, m.id, "public");
        if (existsSync(pub)) cpSync(pub, join(outDir, "projects", m.id), { recursive: true, dereference: true });
      }
      const index = readFileSync(join(outDir, "index.html"), "utf8");
      const start = index.indexOf(MARK);
      const end = index.indexOf(END);
      if (start < 0 || end < 0) throw new Error("head markers missing in index.html");
      for (const page of site.pages) {
        const dir = join(outDir, page.path);
        mkdirSync(dir, { recursive: true });
        for (const lang of [0, 1] as const) {
          const html = `${index.slice(0, start + MARK.length)}\n${headFor(page, lang)}\n${index.slice(end)}`;
          if (!html.includes('type="module"')) throw new Error(`no app script in ${page.path}`);
          writeFileSync(join(dir, lang ? "index.en.html" : "index.html"), html.replace('<html lang="ko">', lang ? '<html lang="en">' : '<html lang="ko">'));
        }
      }
      const today = new Date().toISOString().slice(0, 10);
      writeFileSync(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${site.pages
          .flatMap((p) =>
            ([0, 1] as const).map((lang) => {
              const alt = ([0, 1] as const).map((l) => `<xhtml:link rel="alternate" hreflang="${l ? "en" : "ko"}" href="${pageUrl(p.path, l).replace(/&/g, "&amp;")}"/>`).join("");
              return `  <url><loc>${pageUrl(p.path, lang)}</loc><lastmod>${today}</lastmod>${alt}</url>`;
            }),
          )
          .join("\n")}\n</urlset>\n`,
      );
      writeFileSync(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), sitePlugin()],
  resolve: {
    alias: { "@axolotl/kit": resolve(root, "src/kit/index.ts") },
    preserveSymlinks: true,
    dedupe: ["react", "react-dom", "styled-components", "motion", "zustand"],
  },
  build: { outDir: "dist", assetsInlineLimit: 0, manifest: true },
});
