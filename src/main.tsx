import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import { holdFirstView } from "./handover";
import { loadProject, projectAt } from "./projects";
import { useRoute } from "./router";

const root = document.getElementById("root")!;
const project = projectAt(useRoute.getState().path);

const start = () => {
  if (root.firstElementChild) holdFirstView();
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

if (project) loadProject(project.id).then(start, start);
else start();
