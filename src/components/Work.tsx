import styled from "styled-components";

import { breakpoints, radius } from "../design/foundation";
import { projectAsset, projects } from "../projects";
import { Link } from "../router";
import { usePrefs } from "../store";
import { Reveal, usePick } from "./ui";

const credits: Record<string, string> = {
  presto: "Product · App design & development",
  ondra: "AI · App design & development",
  orbit: "Product · macOS development",
  tavi: "Product · macOS development",
  wallpaper: "Product · macOS development",
  "oh-my-design": "AI · Design tools",
  mimikyu: "AI · Design tools",
  gitdb: "Data · Library development",
};

export function Work() {
  const i = usePrefs(s => s.lang === "ko" ? 0 : 1);
  const pick = usePick();
  return (
    <section id="work" className="section" tabIndex={-1} aria-labelledby="work-title">
      <h2 id="work-title">Works</h2>
      <Grid>
        {projects.map(({ id, name, mount, card }) => (
          <Reveal key={id}>
            <Link href={mount}>
              <Stage $background={card.stage && pick(card.stage.light, card.stage.dark)}>
                <img src={projectAsset(id, pick(card.shot.light, card.shot.dark))} loading="lazy"
                  width={card.shot.width} height={card.shot.height} alt="" decoding="async" />
              </Stage>
              <h3>{name}</h3>
              {credits[id] && <small>{credits[id]} · 2026</small>}
              <p>{card.line[i]} {card.rest[i]}</p>
            </Link>
          </Reveal>
        ))}
      </Grid>
    </section>
  );
}

const Grid = styled.div`
  display: grid;
  margin-top: 4vw;
  grid-template-columns: repeat(2, minmax(0,1fr));
  gap: 4.5rem 2.2vw;
  a { display: block; }
  a h3 {
    margin: 1.5rem 0 .4rem; font: 550 clamp(1.6rem, 2.5vw, 3.4rem)/1.1 var(--display);
    letter-spacing: -.05em;
  }
  a small { color: color-mix(in srgb, ${p => p.theme.ink2} 76%, currentColor); font-weight: 400; }
  p { max-width: 35em; margin-top: .8rem; letter-spacing: -.02em; }
  @media (prefers-reduced-motion: no-preference) {
    img { transition: transform .6s cubic-bezier(.22, 1, .36, 1); }
    a:hover img { transform: translateY(-3%) scale(1.03); }
  }
  @media (max-width: ${breakpoints.tablet}px) {
    grid-template-columns: 1fr; gap: 3rem; margin-top: 2.5rem;
  }
`;

const Stage = styled.div<{ $background?: string }>`
  aspect-ratio: 1.55;
  overflow: hidden;
  background: ${p => p.$background ?? p.theme.stage};
  display: grid;
  place-items: center;
  img {
    width: 84%;
    border-radius: ${radius.sm}px;
    box-shadow: 0 1rem 2.2rem -.85rem rgb(10 15 28 / .32);
  }
`;
