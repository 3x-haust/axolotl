import { AnimatePresence, motion } from "motion/react";
import { useState, type CSSProperties } from "react";
import styled, { useTheme } from "styled-components";

import { light } from "../design/axolotl";
import { ease, motionPresets } from "../design/foundation";
import type { ProjectManifest } from "../kit/types";
import { projectAsset, projects } from "../projects";
import { Link } from "../router";
import { usePrefs } from "../store";
import { useCopy, usePick } from "./ui";

const MotionLink = motion.create(Link);

const swatch = (stage: string) => {
  const colours = stage.match(/#[0-9a-f]{6}|rgb\([^)]*\)/gi) ?? [];
  const [top, bottom] = colours;
  return `linear-gradient(135deg, ${bottom ?? top} 0%, ${bottom ?? top} 50%, ${top} 50%, ${top} 100%)`;
};

function useStage(p: ProjectManifest) {
  const theme = useTheme();
  return p.card.stage?.[theme.scheme] ?? theme.stage;
}


export function Work() {
  const t = useCopy();
  const [active, setActive] = useState(projects[0]?.id);
  const current = projects.find((p) => p.id === active) ?? projects[0];

  return (
    <Section id="work" aria-labelledby="work-title">
      <Head {...motionPresets.rise}>
        <h2 id="work-title">{t.work.label}</h2>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </Head>
      <Grid>
        <List>
          {projects.map((p, i) => (
            <Row key={p.id} project={p} index={i} active={p.id === current?.id} onActive={() => setActive(p.id)} />
          ))}
          <Next {...motionPresets.item(projects.length)}>
            <Num>{String(projects.length + 1).padStart(2, "0")}</Num>
            <div>
              <Name as="p">{t.work.next}</Name>
              <Line>{t.work.nextLine}</Line>
            </div>
          </Next>
        </List>
        <Preview aria-hidden="true">{current && <Stage project={current} />}</Preview>
      </Grid>
    </Section>
  );
}

function Row({ project: p, index, active, onActive }: { project: ProjectManifest; index: number; active: boolean; onActive: () => void }) {
  const i = usePrefs((s) => (s.lang === "ko" ? 0 : 1));
  const stage = useStage(p);
  const dot = swatch(p.card.stage?.light ?? light.stage);
  const t = useCopy();
  return (
    <Item {...motionPresets.item(index)}>
      <RowLink href={p.mount} data-active={active ? "" : undefined} onMouseEnter={onActive} onFocus={onActive}>
        <Num>{String(index + 1).padStart(2, "0")}</Num>
        <div>
          <Name>{p.name}</Name>
          <Line>{p.card.line[i]}</Line>
        </div>
        <Status>
          <i style={{ background: dot }} />
          {p.card.status[i]}
        </Status>
        <Thumb style={{ background: stage }}>
          <img src={projectAsset(p.id, p.icon.svg)} alt="" />
        </Thumb>
        <Go aria-hidden="true">{t.work.open} →</Go>
      </RowLink>
    </Item>
  );
}

function Stage({ project: p }: { project: ProjectManifest }) {
  const pick = usePick();
  const stage = useStage(p);
  const { shot } = p.card;
  return (
    <Frame>
      <AnimatePresence initial={false}>
        <motion.div
          key={p.id}
          className="layer"
          style={{ background: stage } as CSSProperties}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <motion.img
            src={projectAsset(p.id, pick(shot.light, shot.dark))}
            width={shot.width}
            height={shot.height}
            alt=""
            decoding="async"
            initial={{ y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, ease }}
          />
          <span className="icon">
            <img src={projectAsset(p.id, p.icon.svg)} alt="" />
          </span>
        </motion.div>
      </AnimatePresence>
    </Frame>
  );
}

const Section = styled.section`
  padding-bottom: clamp(96px, 12vw, 160px);
`;

const Head = styled(motion.div)`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid ${(p) => p.theme.ink};
  font: 500 13px ${(p) => p.theme.mono};
  color: ${(p) => p.theme.ink2};
  h2 {
    font: inherit;
    color: ${(p) => p.theme.ink};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
  gap: 56px;
  align-items: start;
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const List = styled.ol`
  display: grid;
`;

const Item = styled(motion.li)`
  border-bottom: 1px solid ${(p) => p.theme.line};
`;

const Num = styled.span`
  padding-top: 9px;
  font: 500 13px ${(p) => p.theme.mono};
  color: ${(p) => p.theme.ink3};
`;

const Name = styled.h3`
  margin: 0;
  font-family: ${(p) => p.theme.serif};
  font-size: clamp(28px, 2.7vw, 38px);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
  transition: color 0.2s ease;
`;

const Line = styled.p`
  margin-top: 6px;
  max-width: 30em;
  font-size: 15px;
  line-height: 1.5;
  color: ${(p) => p.theme.ink2};
`;

const Status = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  font-size: 13.5px;
  color: ${(p) => p.theme.ink2};
  white-space: nowrap;
  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px ${(p) => p.theme.line};
  }
`;

const Thumb = styled.span`
  display: none;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  box-shadow: inset 0 0 0 1px ${(p) => p.theme.line};
  img {
    width: 52%;
  }
`;

const Go = styled.span`
  position: absolute;
  right: 0;
  bottom: 22px;
  font: 500 12.5px ${(p) => p.theme.mono};
  color: ${(p) => p.theme.ink};
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.2s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
`;

const RowLink = styled(Link)`
  position: relative;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) auto;
  gap: 0 20px;
  padding: 24px 0 26px;
  ${Name} {
    color: ${(p) => p.theme.ink2};
  }
  &[data-active] ${Name}, &:hover ${Name} {
    color: ${(p) => p.theme.ink};
  }
  &[data-active] ${Go} {
    opacity: 1;
    transform: none;
  }
  @media (max-width: 960px) {
    grid-template-columns: 56px minmax(0, 1fr);
    gap: 0 16px;
    align-items: center;
    padding: 18px 0;
    ${Num}, ${Go} {
      display: none;
    }
    ${Name} {
      color: ${(p) => p.theme.ink};
      font-size: 26px;
    }
    ${Status} {
      grid-column: 2;
      padding-top: 8px;
    }
    ${Thumb} {
      display: grid;
      grid-row: 1 / span 2;
      grid-column: 1;
    }
  }
`;

const Next = styled(motion.li)`
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 0 20px;
  padding: 24px 0 26px;
  ${Name} {
    color: ${(p) => p.theme.ink3};
  }
  ${Line} {
    color: ${(p) => p.theme.ink3};
  }
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    padding: 18px 0;
    ${Num} {
      display: none;
    }
    ${Name} {
      font-size: 26px;
    }
  }
`;

const Preview = styled.div`
  position: sticky;
  top: 32px;
  padding-top: 24px;
  @media (max-width: 960px) {
    display: none;
  }
`;

const Frame = styled.div`
  position: relative;
  aspect-ratio: 5 / 6;
  max-height: calc(100vh - 80px);
  border-radius: 28px;
  overflow: hidden;
  isolation: isolate;
  .layer {
    position: absolute;
    inset: 0;
  }
  .layer > img {
    position: absolute;
    left: 14%;
    top: 22%;
    width: 150%;
    max-width: none;
    border-radius: 12px;
    box-shadow: 0 0 0 0.5px rgb(0 0 0 / 0.12), 0 40px 80px -30px rgb(20 30 60 / 0.5);
  }
  .icon {
    position: absolute;
    left: 28px;
    top: 28px;
    display: grid;
    place-items: center;
    width: 56px;
    height: 56px;
    border-radius: 22.5%;
    background: ${(p) => p.theme.tile};
    box-shadow: inset 0 0 0 1px ${(p) => p.theme.line}, 0 14px 30px -14px rgb(16 40 40 / 0.4);
  }
  .icon img {
    width: 56%;
  }
`;
