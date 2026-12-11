import { motion } from "motion/react";
import styled from "styled-components";

import symbolBlack from "../assets/symbol-black.png";
import symbolWhite from "../assets/symbol-white.png";
import { motionPresets } from "../design/foundation";
import { useCopy, usePick } from "./ui";

export function Ways() {
  const t = useCopy();
  const pick = usePick();
  return (
    <Section id="about" aria-labelledby="about-title">
      <Label {...motionPresets.rise}>
        <h2 id="about-title">{t.note.label}</h2>
      </Label>
      <Letter>
        <motion.p className="hello" {...motionPresets.rise}>
          {t.note.hello}
        </motion.p>
        <motion.p className="lead" {...motionPresets.rise}>
          {t.note.lead}
        </motion.p>
        <Rules>
          {t.note.items.map(([title, body], i) => (
            <motion.li key={title} {...motionPresets.item(i)}>
              <b>{i + 1}</b>
              <div>
                <strong>{title}</strong>
                <span>{body}</span>
              </div>
            </motion.li>
          ))}
        </Rules>
        <Sign {...motionPresets.rise}>
          <img src={pick(symbolBlack, symbolWhite)} width={505} height={509} alt="" />
          <span>{t.note.sign}</span>
        </Sign>
      </Letter>
      <Facts {...motionPresets.rise}>
        {t.facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </Facts>
    </Section>
  );
}

const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.55fr) minmax(0, 1fr);
  gap: 0 56px;
  padding: 20px 0 clamp(96px, 12vw, 150px);
  border-top: 1px solid ${(p) => p.theme.ink};
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const Label = styled(motion.div)`
  h2 {
    font: 500 13px ${(p) => p.theme.mono};
  }
`;

const Letter = styled.div`
  display: grid;
  gap: 18px;
  max-width: 640px;
  padding-top: 40px;
  .hello {
    font-family: ${(p) => p.theme.display};
    font-size: clamp(24px, 2.4vw, 32px);
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.025em;
  }
  .lead {
    font-size: 17px;
    color: ${(p) => p.theme.ink2};
  }
  @media (max-width: 960px) {
    padding-top: 0;
  }
`;

const Rules = styled.ol`
  display: grid;
  margin-top: 10px;
  li {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr);
    padding: 20px 0;
    border-top: 1px solid ${(p) => p.theme.line};
  }
  b {
    font-family: ${(p) => p.theme.serif};
    font-size: 22px;
    font-weight: 500;
    line-height: 1.2;
    color: ${(p) => p.theme.ink3};
  }
  div {
    display: grid;
    gap: 6px;
  }
  strong {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.015em;
  }
  span {
    color: ${(p) => p.theme.ink2};
    line-height: 1.6;
  }
`;

const Sign = styled(motion.p)`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 14px;
  font-size: 15px;
  color: ${(p) => p.theme.ink2};
  img {
    width: 30px;
    height: auto;
  }
`;

const Facts = styled(motion.dl)`
  grid-column: 2;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: start;
  gap: 8px 40px;
  margin-top: 64px;
  max-width: 640px;
  dt {
    font: 500 12px ${(p) => p.theme.mono};
    color: ${(p) => p.theme.ink3};
  }
  dd {
    margin-top: 4px;
    font-size: 14.5px;
  }
  @media (max-width: 960px) {
    grid-column: 1;
    grid-template-columns: 1fr 1fr;
    margin-top: 24px;
  }
`;
