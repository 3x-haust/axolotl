import styled from "styled-components";

import { breakpoints, cssVars, ease, radius } from "../design/foundation";
import { usePrefs } from "../store";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Reveal } from "./ui";
import { Work } from "./Work";

const services = [
  ["Strategy", "기획", "아이디어를 듣고 사용자가 처음 마주할 화면부터 그려요. 꼭 필요한 기능을 추려 첫 버전의 범위를 정해요.", "We map the journey from a user’s first visit and decide which features belong in the first release."],
  ["Design", "디자인", "브랜드의 인상을 정하고, 웹과 앱의 화면을 설계해요. 색과 글자, 버튼을 다시 쓸 수 있게 디자인 시스템으로 정리해요.", "We shape the brand identity and design screens for web and mobile. A shared design system keeps future updates consistent."],
  ["Development", "개발", "랜딩 페이지부터 웹 서비스, 모바일 앱, 운영에 필요한 관리자 화면까지 만들고 배포해요.", "We build, test and launch websites, web apps, mobile apps and the admin tools that support them."],
  ["Solutions", "기술 솔루션", "서로 다른 서비스에 흩어진 데이터를 연결해요. 반복 업무는 자동화하고 필요한 곳에 AI 기능을 더해요.", "We connect data across tools, automate repetitive work and integrate AI where it helps."],
];
const process = [
  ["Discover", "누가 어디서 불편을 겪는지 찾아요.", "Find out who’s struggling and why."],
  ["Explore", "해결할 방법을 여러 방향으로 그려 봐요.", "Sketch different ways to solve it."],
  ["Experiment", "작은 시제품으로 가정을 확인해요.", "Test assumptions with a prototype."],
  ["Create", "화면을 다듬고 기능을 구현해요.", "Refine the design and build the product."],
  ["Release", "함께 검수하고 세상에 공개해요.", "Review it together and launch."],
];

export function Home() {
  const ko = usePrefs(s => s.lang === "ko");
  return (
    <Page onDragStart={event => event.preventDefault()}>
      <a className="skip" href="#work">{ko ? "작업 목록으로 건너뛰기" : "Skip to work"}</a>
      <main>
        <Hero />
        <Work />
        <section className="section split" id="services" aria-labelledby="services-title">
          <h2 id="services-title">Services</h2>
          <Reveal>
            <p className="intro">{ko ? "기획부터 출시까지 함께해요. 필요한 단계만 맡겨도 좋아요." : "Bring us in for a single stage or the whole project, from the first sketch to launch."}</p>
            {services.map(([name, label, kr, en]) => (
              <details key={name}>
                <summary>{name}{ko && <small>{label}</small>}<i aria-hidden="true" /></summary>
                <div><p>{ko ? kr : en}</p></div>
              </details>
            ))}
          </Reveal>
        </section>
        <section className="section split" id="about">
          <h2>About</h2>
          <Reveal>
            <p className="statement">Nothing is final.</p>
            <p className="intro">{ko
              ? "잃어버린 몸의 일부를 다시 만드는 아홀로틀에서 이름을 따왔어요. AXOLOTL은 이미 쓰고 있는 제품도 처음부터 다시 생각해 봐요. 익숙해서 지나쳤던 불편이 새 작업의 출발점이 되곤 해요."
              : "We took our name from the axolotl, a salamander that can regrow lost limbs. We like revisiting familiar products. Often, a frustration we’ve learned to live with is where a new project starts."}</p>
            <h3>{ko ? "일하는 방식" : "How we work"}</h3>
            <ol>{process.map(([step, kr, en], i) => (
              <li key={step}><small>0{i + 1}</small><strong>{step}</strong><span>{ko ? kr : en}</span></li>
            ))}</ol>
          </Reveal>
        </section>
        <Contact />
      </main>
      <Footer home />
    </Page>
  );
}

const Page = styled.div`
  ${cssVars({
    night: "#101113", white: "#f7f7f4", gray: "#a5a7aa", halo: "#25262a",
    line: "rgb(255 255 255 / .2)", "line-strong": "rgb(255 255 255 / .53)",
    gutter: "max(5.2vw, (100vw - 108rem) / 2)", round: radius.pill + "px",
    display: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    ease: `cubic-bezier(${ease.join(",")})`,
  })}
  -webkit-user-select: none;
  user-select: none;
  img, a { -webkit-user-drag: none; }
  input, textarea, a[href^="mailto:"] { -webkit-user-select: text; user-select: text; }
  :is(button, a, summary):focus-visible { outline: 2px solid currentColor; outline-offset: .25rem; }
  .skip { position: fixed; top: -10rem; left: 1rem; background: var(--white); color: var(--night); z-index: 10; padding: 1rem; }
  .skip:focus { top: 1rem; }
  [id] { scroll-margin-top: 0; }
  :where(main button) { background: none; border: none; font: inherit; color: inherit; padding: 0; cursor: pointer; }
  main a, main button { transition: color .3s, background-color .3s, border-color .3s; }
  @media (prefers-reduced-motion: no-preference) {
    main a svg { transition: transform .45s var(--ease); }
  }
  .section {
    padding: clamp(5rem, 9vw, 10rem) var(--gutter);
    border-top: 1px solid ${p => p.theme.line};
  }
  .split { display: grid; grid-template-columns: 42% 1fr; }
  h2, .statement { font: 550 clamp(3.5rem, 6.3vw, 8rem)/1 var(--display); letter-spacing: -.055em; }
  .statement { margin-bottom: 1.75rem; }
  .intro { font-size: clamp(1.18rem, 1.7vw, 2rem); letter-spacing: -.035em; line-height: 1.55; margin-bottom: 3rem; max-width: 42em; }
  details { border-bottom: 1px solid ${p => p.theme.line}; }
  summary {
    list-style: none; display: flex; align-items: center; gap: 1rem; padding: 1.4rem 0;
    font: 500 clamp(1.65rem, 3.1vw, 4rem) var(--display); letter-spacing: -.05em; cursor: pointer;
  }
  summary::-webkit-details-marker { display: none; }
  summary i { display: grid; place-items: center; margin-left: auto; width: .62em; height: .62em; }
  summary i::before, summary i::after {
    content: ""; grid-area: 1/1; width: 100%; height: max(1.5px, .05em); background: currentColor;
  }
  summary i::after { transform: rotate(90deg); }
  details[open] i::after { transform: rotate(0deg); }
  details > div { min-height: 0; overflow: hidden; }
  details p { max-width: 38em; padding-bottom: 1.75rem; font-size: 1.15rem; text-wrap: pretty; }
  @media (prefers-reduced-motion: no-preference) {
    summary i::after { transition: transform .45s var(--ease); }
    details::details-content {
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      transition: grid-template-rows .5s var(--ease), opacity .3s ease, content-visibility .5s allow-discrete;
    }
    details[open]::details-content { grid-template-rows: 1fr; opacity: 1; }
    details p { transform: translateY(-.5rem); transition: transform .45s var(--ease); }
    details[open] p { transform: none; }
  }
  small { font: 500 .94rem ${p => p.theme.font}; letter-spacing: -.02em; }
  h3 { margin: 4rem 0 1.25rem; }
  ol li { display: grid; grid-template-columns: 3rem 33% 1fr; border-top: 1px solid ${p => p.theme.line}; padding-block: 1.1rem; align-items: baseline; }
  ol strong { font: 500 clamp(1.2rem, 1.7vw, 2rem) var(--display); letter-spacing: -.04em; }
  @media (max-width: ${breakpoints.tablet}px) {
    .split { grid-template-columns: 1fr; gap: 2.75rem; }
    .statement { font-size: 2.5rem; }
  }
  @media (max-width: ${breakpoints.phone}px) {
    --gutter: 5.6vw;
    ol li { grid-template-columns: 2rem 1fr; gap: .4rem; }
    ol li span { grid-column: 2; }
    summary { gap: .6rem; }
  }
`;
