import { chmodSync, existsSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const pkg = join(root, "node_modules/serve");
rmSync(pkg, { recursive: true, force: true });
mkdirSync(pkg, { recursive: true });
writeFileSync(join(pkg, "package.json"), JSON.stringify({ name: "serve", version: "99.0.0", type: "module", bin: { serve: "serve.mjs" } }, null, 2));
writeFileSync(join(pkg, "serve.mjs"), `#!/usr/bin/env node\nimport "../../server/serve.mjs";\n`);
chmodSync(join(pkg, "serve.mjs"), 0o755);
const bin = join(root, "node_modules/.bin");
mkdirSync(bin, { recursive: true });
rmSync(join(bin, "serve"), { force: true });
symlinkSync("../serve/serve.mjs", join(bin, "serve"));

const globalServe = "/usr/local/bin/serve";
if (root === "/app" && existsSync("/usr/local/lib/node_modules/serve/package.json")) {
  rmSync(globalServe, { force: true });
  symlinkSync(join(pkg, "serve.mjs"), globalServe);
  console.log("serve -> axolotl server");
}
