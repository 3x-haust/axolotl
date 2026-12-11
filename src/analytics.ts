import type { PostHog } from "posthog-js";

import { useConsent } from "./kit/consent";
import { projectAt } from "./projects";

const KEY = "phc_trC3zL55yPCdtqnrnAvX5fHV6aPt9iQJaNCvyFCkpFac";
const HOST = "https://us.i.posthog.com";

let client: Promise<PostHog | null> | null = null;

export const enabled = () =>
  typeof window !== "undefined" && import.meta.env.PROD && location.hostname === "axolotl.zip" && navigator.doNotTrack !== "1";

let wake = () => {};
const ready = new Promise<void>((resolve) => {
  if (typeof document === "undefined") return;
  wake = resolve;
  const later = () =>
    "requestIdleCallback" in window ? requestIdleCallback(() => resolve(), { timeout: 4000 }) : setTimeout(resolve, 1500);
  if (document.readyState === "complete") later();
  else addEventListener("load", later, { once: true });
});

const BASIC = new Set(["$pageview", "$pageleave", "download_click", "github_click", "film_play", "film_complete", "analytics_consent"]);
const granted = () => useConsent.getState().choice === "granted";

const SOURCES: [string, RegExp][] = [
  ["threads", /^threads$|(^|\.)threads\.(net|com)$/],
  ["x", /^(x|twitter|t\.co)$|(^|\.)(x|twitter)\.com$/],
  ["github", /^github$|(^|\.)github\.com$/],
  ["google", /^google$|(^|\.)google\.[a-z.]+$/],
  ["naver", /^naver$|(^|\.)naver\.com$/],
];

type Arrival = { source: string; utm: Record<string, string> };
let arrival: Arrival | null = null;

function arrived(): Arrival {
  if (arrival) return arrival;
  const query = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = query.get(key);
    if (value) utm[key] = value;
  }
  let host = "";
  try {
    host = new URL(document.referrer).hostname.replace(/^www\./, "");
  } catch {
    host = "";
  }
  const raw = (utm.utm_source || host).toLowerCase();
  const source = !raw ? "direct" : !utm.utm_source && host === location.hostname ? "internal" : (SOURCES.find(([, re]) => re.test(raw))?.[0] ?? raw);
  arrival = { source, utm };
  return arrival;
}

const productAt = (path: string) => projectAt(path.replace(/\/+$/, "") || "/")?.id ?? "axolotl";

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
              before_send: (event) => {
                if (!event || (!granted() && !BASIC.has(event.event))) return null;
                event.properties.product ??= productAt(location.pathname);
                event.properties.source ??= arrived().source;
                return event;
              },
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
  const props = { choice: state.choice, product: productAt(location.pathname), source: arrived().source };
  void load().then((posthog) => {
    if (!posthog) return;
    apply(posthog);
    posthog.capture("analytics_consent", props);
  });
});

function track(event: string, props: Record<string, unknown> = {}) {
  if (!enabled()) return;
  const all = { product: productAt(location.pathname), source: arrived().source, ...props };
  void load().then((posthog) => posthog?.capture(event, all));
}

let landed = false;

export function trackPage(path: string) {
  if (!enabled()) return;
  const { utm } = arrived();
  track("$pageview", { $current_url: location.origin + path, $pathname: path, product: productAt(path), ...(landed ? {} : utm) });
  landed = true;
}

export function trackFilm(step: "play" | "complete") {
  track(`film_${step}`);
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
      if (a.dataset.download) track("download_click", { platform: a.dataset.download });
      else if (/^https:\/\/github\.com\//.test(href)) track("github_click", { href });
    },
    { capture: true },
  );
}
