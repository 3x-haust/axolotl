import type { ComponentType } from "react";

export type Text = [ko: string, en: string];

export type ProjectRoutes = Record<string, ComponentType>;

export type ProjectPage = {
  path: string;
  title: Text;
  description: Text;
  image: string | Text;
  imageAlt: Text;
  schema?: Record<string, unknown>;
};

export type ProjectManifest = {
  id: string;
  name: string;
  mount: string;
  order?: number;
  color: { light: string; dark: string };
  icon: { svg: string; png32: string; touch: string };
  card: {
    line: Text;
    rest: Text;
    status: Text;
    shot: { light: string; dark: string; width: number; height: number };
    stage?: { light: string; dark: string };
  };
  links?: { path: string; label: Text }[];
  pages: ProjectPage[];
};
