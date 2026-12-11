import type { PostHog } from "posthog-js";

import { useConsent } from "./kit/consent";

const KEY = "phc_trC3zL55yPCdtqnrnAvX5fHV6aPt9iQJaNCvyFCkpFac";
const HOST = "https://us.i.posthog.com";

let client: Promise<PostHog | null> | null = null;

export const enabled = () => import.meta.env.PROD && location.hostname === "axolotl.zip" && navigator.doNotTrack !== "1";

let wake = () => {};
const ready = new Promise<void>((resolve) => {
  wake = resolve;
  if (typeof document === "undefined") return;
  const later = () =>
    "requestIdleCallback" in window ? requestIdleCallback(() => resolve(), { timeout: 4000 }) : setTimeout(resolve, 1500);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
});

const BASIC = new Set(["$pageview", "$pageleave", "download_click", "github_click", "security_report_click", "analytics_consent"]);
const granted = () => useConsent.getState().choice === "granted";

function apply(posthog: PostHog) {
  if (granted()) posthog.opt_in_capturing({ captureEventName: false });
  else if (posthog.has_opted_in_capturing()) posthog.opt_out_capturing();
}

function load() {
  if (!client) {
    client = enabled()
      ? ready
          .then(() => import("posthog-js"))
          .then(({ default: posthog }) => {
            posthog.init(KEY, {
              api_host: HOST,
              cookieless_mode: "on_reject",
              opt_out_capturing_by_default: true,
              opt_out_persistence_by_default: true,
              autocapture: { dom_event_allowlist: ["click"], capture_copied_text: false },
              enable_heatmaps: true,
              capture_dead_clicks: false,
              capture_pageview: false,
              capture_pageleave: true,
              disable_session_recording: true,
              disable_surveys: true,
              advanced_disable_feature_flags: true,
              ip: false,
              before_send: (event) => (!event || granted() || BASIC.has(event.event) || event.event.startsWith("social_") ? event : null),
            });
            apply(posthog);
            return posthog;
          })
      : Promise.resolve(null);
  }
  return client;
}

useConsent.subscribe((state, prev) => {
  if (state.choice === prev.choice || !state.choice || !enabled()) return;
  wake();
  void load().then((posthog) => {
    if (!posthog) return;
    apply(posthog);
    posthog.capture("analytics_consent", { choice: state.choice, path: location.pathname });
  });
});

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
      if (a.dataset.download) track("download_click", { label, platform: a.dataset.download, href });
      else if (/security\/advisories\/new/.test(href)) track("security_report_click", { label });
      else if (/github\.com/.test(href)) track("github_click", { href, label });
      else if (href.endsWith("#download")) track("download_click", { label });
      else if (a.dataset.track) track(a.dataset.track, { href, label });
    },
    { capture: true },
  );
}
