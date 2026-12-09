import styled from "styled-components";

import { Label, Reveal, useCopy } from "./ui";

export function Ways() {
  const t = useCopy();
  return (
    <Section id="about" aria-labelledby="about-title">
      <Label id="about-title">{t.ways.label}</Label>
      <List>
        {t.ways.items.map(([title, body], i) => (
          <Reveal key={title} delay={i * 0.08}>
            <Item>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <strong>{title}</strong>
              <span>{body}</span>
            </Item>
          </Reveal>
        ))}
      </List>
      <Reveal>
        <Facts>
          {t.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </Facts>
      </Reveal>
    </Section>
  );
}

const Section = styled.section`
  display: grid;
  gap: 32px;
  padding-bottom: 140px;
`;

const List = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const Item = styled.li`
  display: grid;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid ${(p) => p.theme.ink};
  b {
    font: 500 13px ${(p) => p.theme.mono};
    color: ${(p) => p.theme.ink3};
  }
  strong {
    font-family: ${(p) => p.theme.display};
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.025em;
  }
  span {
    color: ${(p) => p.theme.ink2};
  }
`;

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 56px;
  border-radius: 20px;
  background: ${(p) => p.theme.card};
  div {
    padding: 22px 24px;
  }
  div + div {
    border-left: 1px solid ${(p) => p.theme.line};
  }
  dt {
    font-size: 13px;
    color: ${(p) => p.theme.ink3};
  }
  dd {
    margin-top: 4px;
    font-weight: 500;
  }
  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    div:nth-child(3) {
      border-left: 0;
    }
    div:nth-child(n + 3) {
      border-top: 1px solid ${(p) => p.theme.line};
    }
  }
`;
