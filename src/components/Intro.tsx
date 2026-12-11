import { motion } from "motion/react";
import styled from "styled-components";

import symbolBlack from "../assets/symbol-black.png";
import symbolWhite from "../assets/symbol-white.png";
import { useCopy, usePick } from "./ui";
import { ease } from "../design/foundation";

export function Intro() {
  const t = useCopy();
  const pick = usePick();

  return (
    <Section>
      <Title
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: ease }}
      >
        <Lead>{t.intro.lead}</Lead> {t.intro.rest}
      </Title>
      <Mark
        src={pick(symbolBlack, symbolWhite)}
        width={505}
        height={509}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 0.07, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
    </Section>
  );
}

const Section = styled.section`
  position: relative;
  display: grid;
  align-items: end;
  min-height: min(72vh, 640px);
  padding: 80px 0 96px;
  @media (max-width: 900px) {
    min-height: 0;
    padding: 72px 0 80px;
  }
`;

const Title = styled(motion.h1)`
  position: relative;
  z-index: 1;
  max-width: 19em;
  font-family: ${(p) => p.theme.display};
  font-size: clamp(28px, 3.4vw, 46px);
  line-height: 1.32;
  letter-spacing: -0.03em;
  font-weight: 500;
  color: ${(p) => p.theme.ink3};
`;

const Lead = styled.span`
  color: ${(p) => p.theme.ink};
`;

const Mark = styled(motion.img)`
  position: absolute;
  right: -2%;
  top: 4%;
  width: min(46vw, 560px);
  transform: rotate(-8deg);
  pointer-events: none;
  @media (max-width: 900px) {
    width: 70vw;
    top: 0;
  }
`;
