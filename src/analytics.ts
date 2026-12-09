import type { PostHog } from "posthog-js";

const KEY = "phc_trC3zL55yPCdtqnrnAvX5fHV6aPt9iQJaNCvyFCkpFac";
const HOST = "https://us.i.posthog.com";

let client: Promise<PostHog | null> | null = null;

const enabled = () => import.meta.env.PROD && location.hostname === "axolotl.zip" && navigator.doNotTrack !== "1";

let wake = () => {};
const ready = new Promise<void>((resolve) => {
  wake = resolve;
  const later = () =>
    "requestIdleCallback" in window ? requestIdleCallback(() => resolve(), { timeout: 4000 }) : setTimeout(resolve, 1500);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
});

function load() {
  if (!client) {
    client = enabled()
      ? ready.then(() => import("posthog-js")).then(({ default: posthog }) => {
          posthog.init(KEY, {
            api_host: HOST,
            cookieless_mode: "always",
            persistence: "memory",
            autocapture: false,
            capture_pageview: false,
            capture_pageleave: true,
            disable_session_recording: true,
            disable_surveys: true,
            advanced_disable_feature_flags: true,
            ip: false,
          });
          return posthog;
        })
      : Promise.resolve(null);
  }
  return client;
}

export function track(event: string, props: Record<string, unknown> = {}) {
  if (!enabled()) return;
  void load().then((ph) => ph?.capture(event, { ...props, path: location.pathname }));
}

export function trackPage(path: string) {
  track("$pageview", { $current_url: location.origin + path });
}

export function trackClicks() {
  if (!enabled()) return;
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      wake();
      const href = a.getAttribute("href") || "";
      const label = a.textContent?.trim().slice(0, 40);
      if (/security\/advisories\/new/.test(href)) track("security_report_click", { label });
      else if (/github\.com/.test(href)) track("github_click", { href, label });
      else if (href.endsWith("#download")) track("download_click", { label });
      else if (a.dataset.track) track(a.dataset.track, { href, label });
    },
    { capture: true },
  );
}
