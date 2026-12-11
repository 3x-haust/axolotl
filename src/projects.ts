import type { ProjectManifest, ProjectRoutes } from "./kit/types";
import { createSite, projectAsset } from "./site";

type Entry = { routes: ProjectRoutes };

const manifests = import.meta.glob<ProjectManifest>("../projects/*/project.json", { eager: true, import: "default" });
const entries = import.meta.glob<Entry>("../projects/*/src/index.tsx");

export const site = createSite(Object.values(manifests));

const loaders = new Map(
  Object.entries(manifests).map(([file, m]) => [m.id, entries[file.replace(/project\.json$/, "src/index.tsx")]]),
);

export const projects = site.projects;

const loaded = new Map<string, Entry>();

export const loadProject = (id: string) =>
  loaders.get(id)!().then((entry) => {
    loaded.set(id, entry);
    return entry;
  });

export const loadedProject = (id: string) => loaded.get(id);

export const projectAt = (path: string) => projects.find((p) => path === p.mount || path.startsWith(`${p.mount}/`));

export { projectAsset };
