import { lazy, type ComponentType, type LazyExoticComponent } from "react";

import type { ProjectManifest } from "./kit/types";
import { loadProject } from "./projects";

type View = ComponentType<{ sub: string }>;

const views = new Map<string, LazyExoticComponent<View>>();

function viewFor(id: string) {
  let view = views.get(id);
  if (!view) {
    view = lazy(() =>
      loadProject(id).then(({ routes }) => ({
        default: ({ sub }: { sub: string }) => {
          const Page = routes[sub] ?? routes[""];
          return <Page />;
        },
      })),
    );
    views.set(id, view);
  }
  return view;
}

export function ProjectView({ project, path }: { project: ProjectManifest; path: string }) {
  const View = viewFor(project.id);
  return <View sub={path.slice(project.mount.length).replace(/^\/+/, "")} />;
}
