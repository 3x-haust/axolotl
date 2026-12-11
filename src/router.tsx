import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { create } from "zustand";

type Route = {
  path: string;
  hash: string;
  go: (to: string) => void;
};

const browser = typeof window !== "undefined";

const read = () => (browser ? { path: location.pathname.replace(/\/+$/, "") || "/", hash: location.hash } : { path: "/", hash: "" });

let saving = 0;
function saveScroll() {
  if (saving) return;
  saving = window.setTimeout(() => {
    saving = 0;
    history.replaceState({ ...history.state, y: Math.round(scrollY) }, "");
  }, 200);
}

let restoring = 0;
function restoreScroll(y: number) {
  cancelAnimationFrame(restoring);
  if (!y) return;
  const until = performance.now() + 4000;
  const stop = () => {
    cancelAnimationFrame(restoring);
    removeEventListener("wheel", stop);
    removeEventListener("touchstart", stop);
    removeEventListener("keydown", stop);
  };
  addEventListener("wheel", stop, { passive: true });
  addEventListener("touchstart", stop, { passive: true });
  addEventListener("keydown", stop);
  const step = () => {
    window.scrollTo(0, y);
    if (Math.abs(scrollY - y) < 2 && document.documentElement.scrollHeight >= y + innerHeight) return stop();
    if (performance.now() > until) return stop();
    restoring = requestAnimationFrame(step);
  };
  restoring = requestAnimationFrame(step);
}

export const useRoute = create<Route>()((set) => ({
  ...read(),
  go: (to) => {
    const url = new URL(to, location.href);
    const same = url.pathname === location.pathname;
    clearTimeout(saving);
    saving = 0;
    history.replaceState({ ...history.state, y: Math.round(scrollY) }, "");
    history.pushState({ y: 0 }, "", url.pathname + url.search + url.hash);
    set(read());
    if (url.hash) {
      requestAnimationFrame(() => document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: same ? "smooth" : "auto" }));
    } else if (!same) {
      window.scrollTo(0, 0);
    }
  },
}));

if (browser) {
  history.scrollRestoration = "manual";
  addEventListener("scroll", saveScroll, { passive: true });
  addEventListener("pagehide", () => history.replaceState({ ...history.state, y: Math.round(scrollY) }, ""));
  restoreScroll(history.state?.y ?? 0);
  addEventListener("popstate", (e) => {
    useRoute.setState(read());
    restoreScroll(e.state?.y ?? 0);
  });
}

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
