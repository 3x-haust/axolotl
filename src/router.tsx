import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { create } from "zustand";

type Route = {
  path: string;
  hash: string;
  go: (to: string) => void;
};

const read = () => ({ path: location.pathname.replace(/\/+$/, "") || "/", hash: location.hash });

export const useRoute = create<Route>()((set) => ({
  ...read(),
  go: (to) => {
    const url = new URL(to, location.href);
    const same = url.pathname === location.pathname;
    history.pushState(null, "", url.pathname + url.search + url.hash);
    set(read());
    if (url.hash) {
      requestAnimationFrame(() => document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: same ? "smooth" : "auto" }));
    } else if (!same) {
      window.scrollTo(0, 0);
    }
  },
}));

window.addEventListener("popstate", () => useRoute.setState(read()));

export function Link({ href = "/", onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const go = useRoute((s) => s.go);
  const internal = href.startsWith("/") || href.startsWith("#");
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!internal || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(href.startsWith("#") ? location.pathname + href : href);
  };
  return <a href={href} onClick={handle} {...rest} />;
}
