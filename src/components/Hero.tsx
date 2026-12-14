import { useState } from "react";
import styled from "styled-components";

import symbol from "../assets/symbol-small.webp";
import { breakpoints } from "../design/foundation";
import { usePrefs } from "../store";
import { Arrow } from "./Arrow";
import { Sculpture } from "./Sculpture";

export function Hero() {
  const { lang, setLang } = usePrefs();
  const ko = lang === "ko";
  const [menu, setMenu] = useState(false);
  function switchLanguage() {
    const lang = ko ? "en" : "ko";
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(history.state, "", url);
    setLang(lang);
  }

  return (
    <Cover id="home" onKeyDown={(e) => {
      if (e.key === "Escape" && menu) {
        setMenu(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }}>
      <Bar onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}>
        <a className="brand" href="#home" onClick={() => setMenu(false)}>
          <img width="40" height="40" src={symbol} alt="" />AXOLOTL
        </a>
        <button className="menu" id="menu-toggle" type="button" aria-expanded={menu} aria-controls="navigation"
          aria-label={ko ? "메뉴" : "Menu"} onClick={() => setMenu(!menu)}>
          <span /><span />
        </button>
        <nav id="navigation" data-open={menu} onClick={() => setMenu(false)}>
          <a href="#work">Works</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>
        <div className="actions">
          <button type="button" onClick={switchLanguage} aria-label={ko ? "English" : "한국어"}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55">
              <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20"/>
            </svg>
            {ko ? "EN" : "KO"}
          </button>
          <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
        </div>
      </Bar>
      <Stage onClick={() => setMenu(false)}>
        <div className="headline">
          <h1 lang="en">Make<br />Waves.</h1>
          <p>{ko ? "아이디어를 현실로 만드는 크리에이티브 에이전시." : "A creative agency bringing ideas to life."}</p>
        </div>
        <Sculpture />
      </Stage>
      <Controls>
        <a href="#work"><Arrow angle={90} size={24} />Scroll to explore</a>
      </Controls>
    </Cover>
  );
}

const Cover = styled.section`
  background: var(--night);
  color: var(--white);
  padding-inline: var(--gutter);
  height: max(42rem, 100svh);
  display: grid;
  grid-template-rows: auto 1fr auto;
  overflow: clip;
  font-family: var(--display);
  button, a { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; }
  @media (max-width: ${breakpoints.phone}px) { height: max(35.5rem, 100svh); }
`;

const Bar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
  padding-block: clamp(1.5rem, 3.8svh, 3.5rem);
  font-weight: 500;
  font-size: 1rem;
  .brand { font-size: 1.56rem; letter-spacing: -.055em; font-weight: 750; gap: .65rem; }
  .brand img { width: 1.55em; }
  nav { position: absolute; left: 50%; transform: translateX(-50%); display: flex; gap: 3.1vw; }
  nav a, button, .brand { min-height: 3rem; }
  .actions { display: flex; align-items: center; gap: 2.3vw; }
  .actions button { font-size: .875rem; }
  .actions a { border: 1px solid var(--line-strong); border-radius: var(--round); padding: .68rem 1.25rem; gap: 1rem; }
  .actions a:hover { color: var(--night); background: var(--white); }
  nav a:hover, button:hover { color: var(--gray); }
  .menu { display: none; }
  @media (max-width: 800px) {
    padding-block: 1rem;
    .brand { font-size: 1.2rem; gap: .38rem; }
    .actions { margin-left: auto; gap: 1rem; }
    .actions button svg { display: none; }
    .actions a { font-size: .875rem; gap: .375rem; padding: .5rem .75rem; }
    .menu { order: 1; display: grid; align-content: center; justify-content: end; width: 2.5rem; gap: .35rem; }
    .menu span { width: 1.35rem; height: 1px; background: currentColor; }
    .menu[aria-expanded="true"] span:first-child { transform: translateY(.2rem) rotate(45deg); }
    .menu[aria-expanded="true"] span:last-child { transform: translateY(-.2rem) rotate(-45deg); }
    nav {
      display: none; top: 100%; width: 100vw; padding: 1rem var(--gutter) 2rem;
      background: var(--night); font-size: 1.6rem;
    }
    nav[data-open="true"] { display: grid; }
    nav a { justify-content: start; border-bottom: 1px solid var(--line); }
  }
  @media (max-width: 360px) { .brand { font-size: 1rem; } .actions { gap: .6rem; } }
`;

const Stage = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 0;
  .headline { position: relative; z-index: 1; }
  h1 {
    font-size: min(12.9vw, max(9rem, 21svh), 16rem);
    font-weight: 600;
    line-height: .86;
    letter-spacing: -.063em;
    margin-left: -.055em;
  }
  p {
    margin-top: clamp(2rem, 4.7svh, 4rem);
    font: 450 clamp(1rem, 1.44vw, 1.6rem)/1.5 ${p => p.theme.font};
    letter-spacing: -.035em;
  }
  .sculpture {
    position: absolute;
    pointer-events: none;
    right: max(-2vw, -2rem);
    width: min(52vw, max(32rem, 83svh), 60rem);
    aspect-ratio: 1;
    background: radial-gradient(ellipse at center, var(--halo), transparent 70%);
  }
  img, canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
  canvas { opacity: 0; }
  .sculpture[data-ready="true"] canvas { opacity: 1; }
  .sculpture[data-ready="true"] img { visibility: hidden; }
  @media (prefers-reduced-motion: no-preference) {
    canvas { transition: opacity .35s; }
    .sculpture[data-ready="true"] img { transition: visibility 0s .35s; }
  }
  @media (max-width: 800px) and (orientation: portrait), (max-width: ${breakpoints.phone}px) {
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
    .headline { margin-top: 2svh; }
    h1 { font-size: min(24.5vw, 13svh); line-height: .9; }
    p { margin-top: 1.25rem; font-size: clamp(.875rem, 3.92vw, 1.25rem); }
    .sculpture {
      position: relative; right: auto; flex: 1; width: 100%;
      min-height: 0; max-height: 96vw; margin-top: 1.5svh;
    }
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  padding: 2.5svh 0 max(2rem, 5svh);
  font-size: .9375rem;
  a { gap: .875rem; min-height: 3rem; }
  a:hover svg { transform: translateY(.25rem); }
  @media (max-width: 1100px) {
    body:has(#consent-summary) & { padding-bottom: calc(6rem + env(safe-area-inset-bottom)); }
  }
  @media (max-width: ${breakpoints.phone}px) {
    font-size: .8rem; padding-block: 1rem 1.6rem;
    a { gap: .375rem; }
  }
`;
