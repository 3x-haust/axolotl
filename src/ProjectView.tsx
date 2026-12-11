import { lazy, type ComponentType } from "react";

import type { ProjectManifest, ProjectRoutes } from "./kit/types";
import { loadProject, loadedProject } from "./projects";

type View = ComponentType<{ sub: string }>;

const views = new Map<string, View>();

const pick =
  (routes: ProjectRoutes): View =>
  ({ sub }) => {
    const Page = routes[sub] ?? routes[""];
    return <Page />;
  };

function viewFor(id: string) {
  let view = views.get(id);
  if (!view) {
    const entry = loadedProject(id);
    view = entry ? pick(entry.routes) : lazy(() => loadProject(id).then(({ routes }) => ({ default: pick(routes) })));
    views.set(id, view);
  }
  return view;
}

export function ProjectView({ project, path }: { project: ProjectManifest; path: string }) {
  const View = viewFor(project.id);
  return <View sub={path.slice(project.mount.length).replace(/^\/+/, "")} />;
}
