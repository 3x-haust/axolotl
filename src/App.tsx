import { MotionConfig, motion } from "motion/react";
import { Suspense, useEffect, useRef, useSyncExternalStore } from "react";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";

import { Footer } from "./components/Footer";
import { ConsentBanner } from "./components/Consent";
import { Header } from "./components/Header";
import { Privacy } from "./components/Privacy";
import { Work } from "./components/Work";
import { trackClicks, trackPage } from "./analytics";
import { FirstView } from "./handover";
import { useHead } from "./head";
import { projectAt } from "./projects";
import { ProjectView } from "./ProjectView";
import { useRoute } from "./router";
import { usePrefs } from "./store";
import { dark, light } from "./design/axolotl";
import { motionPresets } from "./design/foundation";

const query = typeof window === "undefined" ? null : window.matchMedia("(prefers-color-scheme: dark)");
const subscribe = (cb: () => void) => {
  query?.addEventListener("change", cb);
  return () => query?.removeEventListener("change", cb);
};

export const serverScheme = { dark: false };
const prefersDark = () => query?.matches ?? serverScheme.dark;

function useScheme() {
  const mode = usePrefs((s) => s.mode);
  const systemDark = useSyncExternalStore(subscribe, prefersDark, prefersDark);
  return mode === "system" ? (systemDark ? "dark" : "light") : mode;
}

export function App() {
  const scheme = useScheme();
  const lang = usePrefs((s) => s.lang);
  const theme = scheme === "dark" ? dark : light;
  const path = useRoute((s) => s.path);
  const project = projectAt(path);
  const firstPath = useRef(path);
  useHead(path, lang);
  useEffect(() => trackClicks(), []);
  useEffect(() => trackPage(path), [path]);
  useEffect(() => {
    if (path !== firstPath.current) firstPath.current = "";
  }, [path]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.style.colorScheme = scheme;
  }, [lang, scheme]);

  return (
    <ThemeProvider theme={theme}>
      <MotionConfig reducedMotion="user">
        <Global />
        <FirstView>
        <Suspense fallback={null}>
        <motion.div key={path} {...motionPresets.page} initial={path === firstPath.current ? false : motionPresets.page.initial}>
        {project ? (
          <ProjectView project={project} path={path} />
        ) : path === "/privacy" ? (
          <>
            <Header />
            <Privacy />
            <Footer />
          </>
        ) : (
          <>
            <Header />
            <Main>
              <Work />
            </Main>
            <Footer />
          </>
        )}
        </motion.div>
        </Suspense>
        </FirstView>
        <ConsentBanner />
      </MotionConfig>
    </ThemeProvider>
  );
}

const Global = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; -webkit-tap-highlight-color: transparent; scroll-behavior: smooth; }
  [id] { scroll-margin-top: 88px; }
  body {
    margin: 0;
    background: ${(p) => p.theme.page};
    color: ${(p) => p.theme.ink};
    font: 16px/1.55 ${(p) => p.theme.font};
    -webkit-font-smoothing: antialiased;
    word-break: keep-all;
    overflow-wrap: anywhere;
    overflow-x: clip;
    transition: background 0.3s ease, color 0.3s ease;
  }
  h1, h2, p { margin: 0; }
  a { color: inherit; text-decoration: none; }
  a:focus-visible, button:focus-visible { outline: 2px solid #67c3ce; outline-offset: 3px; border-radius: 8px; }
  img { display: block; max-width: 100%; height: auto; }
  ol, dl, dd { margin: 0; padding: 0; list-style: none; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
`;

const Main = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 max(40px, env(safe-area-inset-right)) 0 max(40px, env(safe-area-inset-left));
  @media (max-width: 900px) {
    padding: 0 max(20px, env(safe-area-inset-right)) 0 max(20px, env(safe-area-inset-left));
  }
`;
