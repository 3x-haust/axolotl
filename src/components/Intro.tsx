import { motion, useScroll, useTransform } from "motion/react";
import styled from "styled-components";

import symbolBlack from "../assets/symbol-black.png";
import symbolWhite from "../assets/symbol-white.png";
import { useCopy, usePick } from "./ui";

export function Intro() {
  const t = useCopy();
  const pick = usePick();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 800], [-8, 14]);
  const y = useTransform(scrollY, [0, 800], [0, 120]);

  return (
    <Section>
      <Title
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Lead>{t.intro.lead}</Lead> {t.intro.rest}
      </Title>
      <Mark
        src={pick(symbolBlack, symbolWhite)}
        width={505}
        height={509}
        alt=""
        aria-hidden="true"
        style={{ rotate, y }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.07, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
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
  pointer-events: none;
  @media (max-width: 900px) {
    width: 70vw;
    top: 0;
  }
`;
