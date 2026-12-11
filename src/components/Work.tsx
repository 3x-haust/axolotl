import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import styled from "styled-components";

import type { ProjectManifest } from "../kit/types";
import { projectAsset, projects } from "../projects";
import { Link } from "../router";
import { usePrefs } from "../store";
import { Label, Pill, Reveal, useCopy, usePick } from "./ui";

const MotionLink = motion.create(Link);

export function Work() {
  const t = useCopy();
  return (
    <Section id="work" aria-labelledby="work-title">
      <Label id="work-title">{t.work.label}</Label>
      {projects.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.06}>
          <ProjectCard project={p} />
        </Reveal>
      ))}
      <Reveal delay={0.1}>
        <Next>{t.work.next}</Next>
      </Reveal>
    </Section>
  );
}

function ProjectCard({ project: p }: { project: ProjectManifest }) {
  const t = useCopy();
  const pick = usePick();
  const i = usePrefs((s) => (s.lang === "ko" ? 0 : 1));
  const card = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: card, offset: ["start end", "end start"] });
  const shotY = useTransform(scrollYProgress, [0, 1], [60, -40]);
  const { shot } = p.card;
  return (
    <Card ref={card} href={p.mount} $stage={p.card.stage} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 26 }}>
      <Text>
        <App>
          <img src={projectAsset(p.id, p.icon.svg)} alt="" />
        </App>
        <Name>{p.name}</Name>
        <Line>
          <span>{p.card.line[i]}</span> {p.card.rest[i]}
        </Line>
        <Status>
          <i />
          {p.card.status[i]}
        </Status>
        <Go as="span">{t.work.more}</Go>
      </Text>
      <Shot aria-hidden="true">
        <motion.img
          src={projectAsset(p.id, pick(shot.light, shot.dark))}
          width={shot.width}
          height={shot.height}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ y: shotY }}
        />
      </Shot>
    </Card>
  );
}

const Section = styled.section`
  display: grid;
  gap: 20px;
  padding-bottom: 120px;
`;

const Card = styled(MotionLink)<{ $stage?: { light: string; dark: string } }>`
  display: grid;
  grid-template-columns: minmax(300px, 0.75fr) minmax(0, 1.25fr);
  min-height: 560px;
  border-radius: 28px;
  background: ${(p) => p.$stage?.[p.theme.scheme] ?? p.theme.stage};
  overflow: hidden;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    min-height: 0;
  }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding: 48px;
  @media (max-width: 900px) {
    padding: 32px 24px 8px;
  }
`;

const App = styled.span`
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin-bottom: auto;
  border-radius: 22.5%;
  background: ${(p) => p.theme.tile};
  box-shadow: inset 0 0 0 1px ${(p) => p.theme.line}, 0 14px 30px -14px rgb(16 60 40 / 0.45);
  img {
    width: 56%;
  }
  @media (max-width: 900px) {
    margin-bottom: 0;
  }
`;

const Name = styled.p`
  margin-top: 32px;
  font-family: ${(p) => p.theme.display};
  font-size: 34px;
  font-weight: 600;
  letter-spacing: -0.03em;
  @media (max-width: 900px) {
    margin-top: 20px;
  }
`;

const Line = styled.p`
  max-width: 20em;
  font-size: 18px;
  color: ${(p) => p.theme.ink2};
  span {
    color: ${(p) => p.theme.ink};
  }
`;

const Status = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: ${(p) => p.theme.ink2};
  i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${(p) => p.theme.ok};
  }
`;

const Go = styled(Pill)`
  margin-top: 14px;
`;

const Shot = styled.div`
  position: relative;
  img {
    position: absolute;
    left: 0;
    top: 40px;
    width: 128%;
    max-width: none;
    border-radius: 12px;
    box-shadow: 0 0 0 0.5px rgb(0 0 0 / 0.12), 0 40px 80px -30px rgb(20 30 60 / 0.5);
  }
  @media (max-width: 900px) {
    aspect-ratio: 1.25;
    img {
      left: 24px;
      top: 16px;
      width: 150%;
    }
  }
`;

const Next = styled.p`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  padding: 0 4px;
  color: ${(p) => p.theme.ink2};
  font-size: 15px;
  &::before {
    content: "";
    flex: none;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1.5px ${(p) => p.theme.ink3};
  }
`;
