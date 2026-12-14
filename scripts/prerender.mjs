import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { build } from "vite";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const out = join(root, ".prerender");

await build({
  root,
  logLevel: "warn",
  ssr: { noExternal: ["styled-components"] },
  build: { ssr: "src/prerender.tsx", outDir: out, emptyOutDir: true, copyPublicDir: false, manifest: false },
});
const { pages, render } = await import(pathToFileURL(join(out, "prerender.js")).href);

const manifestFile = join(dist, ".vite/manifest.json");
const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
const chunks = (key, seen = new Set()) => {
  if (seen.has(key) || !manifest[key]) return seen;
  seen.add(key);
  for (const dep of manifest[key].imports ?? []) chunks(dep, seen);
  return seen;
};
const loaded = chunks("index.html");

const schemes = [
  ["system", false],
  ["system", true],
  ["light", false],
  ["dark", true],
];

const pick = `(()=>{var d=document.documentElement,p={};try{p=JSON.parse(localStorage.getItem("axolotl-prefs")).state||{}}catch(e){}var q=new URLSearchParams(location.search).get("lang"),m=p.mode||"system",l=q=="ko"||q=="en"?q:p.lang||(navigator.language.startsWith("ko")?"ko":"en"),s=m=="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;d.lang=l;d.style.colorScheme=s;d.dataset.pre=l+"."+m+"."+s})()`;
const place = `(()=>{var d=document.documentElement,k=d.dataset.pre,t=k&&document.querySelector('script[data-keys~="'+k+'"]');delete d.dataset.pre;if(t)document.getElementById("root").innerHTML=t.textContent})()`;

const still = (html) =>
  html
    .replace(/<source\b[^>]*>/g, "")
    .replace(/<video\b[^>]*>/g, (tag) => tag.replace(/\s(?:src|autoplay|preload)(?:="[^"]*")?(?=[\s>])/gi, "").replace(/>$/, ' preload="none">'));

for (const { path, project: id } of pages) {
  const variants = new Map();
  for (const lang of ["ko", "en"]) {
    for (const [mode, dark] of schemes) {
      const { html, css } = await render(path, mode, dark, lang);
      const markup = css.replace(/<style[^>]*>/g, "<style>") + still(html);
      if (/<\/?(script|noscript)/i.test(markup)) throw new Error(`prerender of ${path} contains a script tag`);
      const key = `${lang}.${mode}.${dark ? "dark" : "light"}`;
      variants.set(markup, [...(variants.get(markup) ?? []), key]);
    }
  }
  const project = id && Object.entries(manifest).find(([, m]) => m.src === `projects/${id}/src/index.tsx`);
  const preload = project
    ? [...chunks(project[0])].filter((key) => !loaded.has(key)).map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}">`)
    : [];
  for (const [name, lang] of [["index.html", "ko"], ["index.en.html", "en"]]) {
    const file = join(dist, path, name);
    const page = readFileSync(file, "utf8");
    if (!page.includes('<div id="root"></div>')) throw new Error(`no empty root in ${path}/${name}`);
    const fallback = [...variants].find(([, keys]) => keys.includes(`${lang}.system.light`))[0];
    const body = [
      '<div id="root"></div>',
      ...[...variants].map(([markup, keys]) => `<script type="text/x-prerender" data-keys="${keys.join(" ")}">${markup}</script>`),
      `<script>${place}</script>`,
      `<noscript>${fallback.replaceAll("data-card-src=", "src=")}</noscript>`,
    ].join("\n");
    const html = page
      .replace("</head>", `${preload.join("\n")}${preload.length ? "\n" : ""}<script>${pick}</script>\n</head>`)
      .replace('<div id="root"></div>', () => body);
    writeFileSync(file, html);
  }
  console.log(`prerendered ${path}: ${variants.size} variants`);
}

rmSync(join(dist, ".vite"), { recursive: true, force: true });
if (existsSync(out)) rmSync(out, { recursive: true, force: true });
