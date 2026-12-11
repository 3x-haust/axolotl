import { renderToString } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";

import { App, serverScheme } from "./App";
import { holdFirstView } from "./handover";
import { loadProject, projectAt, site } from "./projects";
import { useRoute } from "./router";
import { usePrefs, type Lang, type Mode } from "./store";

holdFirstView();

export const pages = site.pages.map((p) => ({ path: p.path, project: projectAt(p.path)?.id }));

export async function render(path: string, mode: Mode, dark: boolean, lang: Lang) {
  const project = projectAt(path);
  if (project) await loadProject(project.id);
  Object.assign(useRoute.getInitialState(), { path, hash: "" });
  Object.assign(usePrefs.getInitialState(), { mode, lang });
  serverScheme.dark = dark;
  const sheet = new ServerStyleSheet();
  try {
    const html = renderToString(sheet.collectStyles(<App />));
    return { html, css: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}
