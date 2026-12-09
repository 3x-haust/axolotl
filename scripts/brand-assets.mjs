import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { chromium } from "playwright-core";

const root = resolve(import.meta.dirname, "..");
const pub = join(root, "public");
const type = (p) => (p.endsWith(".svg") ? "image/svg+xml" : p.endsWith(".webp") ? "image/webp" : "image/png");
const asset = (p) => `data:${type(p)};base64,${readFileSync(join(root, p)).toString("base64")}`;

const tmp = mkdtempSync(join(tmpdir(), "brand-"));
const small = (name) => {
  const out = join(tmp, name);
  execFileSync("sips", ["-Z", "96", join(root, "src/assets", name), "--out", out], { stdio: "ignore" });
  return `data:image/png;base64,${readFileSync(out).toString("base64")}`;
};
writeFileSync(
  join(pub, "icons/axolotl.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><style>.w{display:none}@media (prefers-color-scheme:dark){.b{display:none}.w{display:inline}}</style><image class="b" width="96" height="96" href="${small("symbol-black.png")}"/><image class="w" width="96" height="96" href="${small("symbol-white.png")}"/></svg>\n`,
);
rmSync(tmp, { recursive: true });

const font = `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Apple SD Gothic Neo", "Pretendard", system-ui, sans-serif`;
const mono = `ui-monospace, "SF Mono", Menlo, monospace`;
const base = `*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%}body{font-family:${font};-webkit-font-smoothing:antialiased}`;

const jobs = [
  ["icons/axolotl-32.png", 32, 32, `<body style="display:grid;place-items:center"><img src="${asset("src/assets/symbol-gray.png")}" style="width:30px"></body>`],
  ["icons/axolotl-180.png", 180, 180, `<body style="background:#f4f4f1;display:grid;place-items:center"><img src="${asset("src/assets/symbol-black.png")}" style="width:118px"></body>`],
  ["icons/axolotl-512.png", 512, 512, `<body style="background:#f4f4f1;display:grid;place-items:center"><img src="${asset("src/assets/symbol-black.png")}" style="width:336px"></body>`],
  [
    "og/axolotl.png",
    1200,
    630,
    `<body style="background:#f4f4f1;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between">
      <img src="${asset("src/assets/symbol-black.png")}" style="position:absolute;right:-60px;top:40px;width:620px;opacity:.07;transform:rotate(-8deg)">
      <img src="${asset("src/assets/lockup-black.png")}" style="height:72px;width:auto;align-self:flex-start">
      <div>
        <p style="font-size:62px;font-weight:700;letter-spacing:-0.03em;line-height:1.18;color:#141517">매일 손이 가는<br>작은 프로그램을 만들어요.</p>
        <p style="margin-top:28px;font:500 24px ${mono};color:#74767c">axolotl.zip</p>
      </div>
    </body>`,
  ],
];

const browser = await chromium.launch();
for (const [out, width, height, body] of jobs) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head>${body}</html>`);
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(pub, out), omitBackground: out.endsWith("-32.png") });
  await page.close();
}
await browser.close();
console.log(`wrote ${jobs.length + 1} files`);
