import { useEffect } from "react";

import { site } from "./projects";
import { ORIGIN, pageUrl } from "./site";
import type { Lang } from "./store";

function tag<T extends HTMLElement>(selector: string, make: () => T) {
  let el = document.head.querySelector<T>(selector);
  if (!el) {
    el = make();
    document.head.append(el);
  }
  return el;
}

function meta(attr: "name" | "property", key: string, content: string) {
  tag<HTMLMetaElement>(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement("meta");
    m.setAttribute(attr, key);
    return m;
  }).content = content;
}

function link(selector: string, rel: string, href: string) {
  tag<HTMLLinkElement>(selector, () => {
    const l = document.createElement("link");
    l.rel = rel;
    return l;
  }).href = href;
}

export function useHead(path: string, lang: Lang) {
  useEffect(() => {
    const page = site.pageFor(path);
    const { brand } = page;
    const i = lang === "ko" ? 0 : 1;
    document.title = page.title[i];
    meta("name", "description", page.description[i]);
    meta("property", "og:title", page.title[i]);
    meta("property", "og:description", page.description[i]);
    meta("property", "og:url", pageUrl(page.path, i));
    meta("property", "og:image", ORIGIN + page.image[i]);
    meta("property", "og:site_name", brand.name);
    link('link[rel="canonical"]', "canonical", pageUrl(page.path, i));
    link('link[rel="icon"][type="image/svg+xml"]', "icon", brand.icon);
    link('link[rel="icon"][type="image/png"]', "icon", brand.iconFallback);
    link('link[rel="apple-touch-icon"]', "apple-touch-icon", brand.touchIcon);
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      m.content = m.media.includes("dark") ? brand.color.dark : brand.color.light;
    });
  }, [path, lang]);
}
