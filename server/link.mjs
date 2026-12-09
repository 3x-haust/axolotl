import { chmodSync, mkdirSync, rmSync, symlinkSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const bin = join(root, "node_modules/.bin");
mkdirSync(bin, { recursive: true });
rmSync(join(bin, "serve"), { force: true });
symlinkSync("../../server/serve.mjs", join(bin, "serve"));
chmodSync(join(root, "server/serve.mjs"), 0o755);
