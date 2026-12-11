import styled from "styled-components";

import symbolBlack from "../assets/symbol-black.png";
import symbolWhite from "../assets/symbol-white.png";
import { Label, Reveal, useCopy, usePick } from "./ui";

export function Ways() {
  const t = useCopy();
  const pick = usePick();
  return (
    <Section id="about" aria-labelledby="about-title">
      <Label id="about-title">{t.ways.label}</Label>
      <Note>
        {t.ways.items.map(([lead, rest], i) => (
          <Reveal key={lead} delay={i * 0.06}>
            <p>
              <strong>{lead}</strong> {rest}
            </p>
          </Reveal>
        ))}
        <Reveal delay={0.2}>
          <Sign>
            <img src={pick(symbolBlack, symbolWhite)} width={505} height={509} alt="" />
            {t.ways.sign}
          </Sign>
          <Facts>{t.facts}</Facts>
        </Reveal>
      </Note>
    </Section>
  );
}

const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(160px, 1fr) minmax(0, 2fr);
  gap: 24px 40px;
  padding: 24px 0 140px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 16px 0 96px;
  }
`;

const Note = styled.div`
  display: grid;
  gap: 22px;
  max-width: 34em;
  font-size: clamp(18px, 1.6vw, 21px);
  line-height: 1.7;
  letter-spacing: -0.012em;
  strong {
    font-weight: 600;
  }
`;

const Sign = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  font-size: 16px;
  img {
    width: 26px;
    height: auto;
  }
`;

const Facts = styled.p`
  margin-top: 10px;
  font-size: 13.5px;
  line-height: 1.6;
  color: ${(p) => p.theme.ink2};
`;
