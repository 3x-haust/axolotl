import { useLayoutEffect, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { create } from "zustand";

type Route = {
  path: string;
  hash: string;
  restore?: number;
  go: (to: string) => void;
};

const browser = typeof window !== "undefined";

const read = () => (browser ? { path: location.pathname.replace(/\/+$/, "") || "/", hash: location.hash } : { path: "/", hash: "" });

// Save each visit separately, even when two entries point at the same URL.
const positions = new Map<string, number>();
let current = "";
let sequence = 0;
const entryId = () => `${performance.timeOrigin}:${++sequence}`;

function selectEntry() {
  const state = history.state;
  current = state?.entry ?? entryId();
  if (!state?.entry) history.replaceState({ ...state, entry: current }, "");
}

function persist() {
  const y = Math.max(0, Math.round(scrollY));
  positions.set(current, y);
  history.replaceState({ ...history.state, y }, "");
}

export const useRoute = create<Route>()((set) => ({
  ...read(),
  go: (to) => {
    const url = new URL(to, location.href);
    persist();
    current = entryId();
    history.pushState({ entry: current }, "", url);
    set({ ...read(), restore: undefined });
  },
}));

if (browser) {
  history.scrollRestoration = "manual";
  selectEntry();
  addEventListener("scroll", () => positions.set(current, Math.max(0, Math.round(scrollY))), { passive: true });
  addEventListener("pagehide", persist);
  addEventListener("popstate", () => {
    selectEntry();
    const restore = positions.get(current) ?? history.state?.y;
    if (restore != null && restore !== history.state?.y) history.replaceState({ ...history.state, y: restore }, "");
    useRoute.setState({ ...read(), restore });
  });
}

// Mount inside Suspense so the destination has a layout before we scroll.
export function ScrollRestoration() {
  const route = useRoute();
  useLayoutEffect(() => {
    const y = route.restore ?? history.state?.y;
    if (y == null && route.hash) {
      document.getElementById(route.hash.slice(1))?.scrollIntoView();
      return;
    }
    const top = y ?? 0;
    const restore = () => window.scrollTo({ top, behavior: "instant" });
    if (top === 0) {
      restore();
      return;
    }
    // Entry animations shouldn't move the viewport after we land.
    const root = document.documentElement;
    const anchor = root.style.overflowAnchor;
    root.style.overflowAnchor = "none";
    restore();

    // A late image or font can still leave the document too short.
    const observer = new ResizeObserver(() => {
      restore();
      if (Math.abs(scrollY - top) <= 1) observer.disconnect();
    });
    const timer = window.setTimeout(stop, 1000);
    function stop() {
      clearTimeout(timer);
      root.style.overflowAnchor = anchor;
      observer.disconnect();
      removeEventListener("pointerdown", stop);
      removeEventListener("wheel", stop);
      removeEventListener("touchstart", stop);
      removeEventListener("keydown", stop);
    }
    if (Math.abs(scrollY - top) > 1) observer.observe(document.body);
    addEventListener("pointerdown", stop);
    addEventListener("wheel", stop, { passive: true });
    addEventListener("touchstart", stop, { passive: true });
    addEventListener("keydown", stop);
    return stop;
  }, [route]);
  return null;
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
