import { motion } from "motion/react";
import styled from "styled-components";

import { motionPresets } from "../design/foundation";
import { projects } from "../projects";
import { useCopy } from "./ui";

export function Intro() {
  const t = useCopy();

  return (
    <Section>
      <Title>
        {t.intro.title.map((line, i) => (
          <motion.span key={line} {...motionPresets.enter(i)}>
            {line}
          </motion.span>
        ))}
      </Title>
      <Side {...motionPresets.enter(2)}>
        <Body>{t.intro.body}</Body>
        <Meta>
          <span>{t.intro.count(projects.length)}</span>
          <span>{t.intro.since}</span>
        </Meta>
      </Side>
    </Section>
  );
}

const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(280px, 1fr);
  gap: 48px 72px;
  align-items: end;
  padding: clamp(72px, 11vw, 150px) 0 clamp(56px, 7vw, 96px);
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const Title = styled.h1`
  display: grid;
  font-family: ${(p) => p.theme.display};
  font-size: clamp(38px, 5.4vw, 76px);
  line-height: 1.12;
  letter-spacing: -0.04em;
  font-weight: 650;
  span {
    display: block;
  }
  :lang(ko) & {
    line-height: 1.22;
    letter-spacing: -0.035em;
  }
`;

const Side = styled(motion.div)`
  display: grid;
  gap: 22px;
  padding-bottom: 8px;
`;

const Body = styled.p`
  max-width: 26em;
  font-size: 17px;
  line-height: 1.65;
  color: ${(p) => p.theme.ink};
`;

const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  font-size: 14px;
  color: ${(p) => p.theme.ink2};
  span:first-child::before {
    content: "";
    display: inline-block;
    width: 7px;
    height: 7px;
    margin-right: 8px;
    border-radius: 50%;
    background: ${(p) => p.theme.ok};
    vertical-align: 1px;
  }
`;
