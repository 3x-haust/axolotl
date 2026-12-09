import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const list = JSON.parse(readFileSync(join(root, "projects.json"), "utf8"));
const remote = process.env.PROJECTS_REMOTE === "1";
const git = (...args) => execFileSync("git", args, { stdio: ["ignore", "ignore", "inherit"] });

mkdirSync(join(root, "projects"), { recursive: true });

for (const { id, repo, dir, ref = "main" } of list) {
  const link = join(root, "projects", id);
  const name = repo.split("/")[1];
  const local = process.env[`PROJECT_${id.toUpperCase()}_DIR`] || resolve(root, "..", name, dir);
  let source;
  if (!remote && existsSync(join(local, "project.json"))) {
    source = local;
  } else {
    const checkout = join(root, ".projects", id);
    rmSync(checkout, { recursive: true, force: true });
    mkdirSync(checkout, { recursive: true });
    git("-C", checkout, "init", "--quiet");
    git("-C", checkout, "remote", "add", "origin", `https://github.com/${repo}.git`);
    git("-C", checkout, "sparse-checkout", "set", dir);
    git("-C", checkout, "fetch", "--quiet", "--depth", "1", "--filter=blob:none", "origin", ref);
    git("-C", checkout, "checkout", "--quiet", "FETCH_HEAD");
    source = join(checkout, dir);
  }
  if (existsSync(link) || lstatExists(link)) rmSync(link, { recursive: true, force: true });
  symlinkSync(relative(join(root, "projects"), source), link);
  console.log(`project ${id}: ${source === local ? "local" : `${repo}@${ref}`}`);
}

function lstatExists(p) {
  try {
    lstatSync(p);
    return true;
  } catch {
    return false;
  }
}
