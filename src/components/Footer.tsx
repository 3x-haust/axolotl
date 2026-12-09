import { motion } from "motion/react";
import styled from "styled-components";

import logoBlack from "../assets/logotype-black.png";
import logoWhite from "../assets/logotype-white.png";
import { projects } from "../projects";
import { Link } from "../router";
import { mountPath } from "../site";
import { usePrefs } from "../store";
import { usePick } from "./ui";
import { ease } from "../design/foundation";

export function Footer() {
  const i = usePrefs((s) => (s.lang === "ko" ? 0 : 1));
  const pick = usePick();
  return (
    <Foot initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: ease }}>
      <Logo src={pick(logoBlack, logoWhite)} width={1256} height={314} alt="Axolotl" />
      <Rule aria-hidden="true" />
      <Links>
        {projects.flatMap((p) => [
          <Link key={p.id} href={p.mount}>
            {p.name}
          </Link>,
          ...(p.links ?? []).map((l) => (
            <Link key={`${p.id}/${l.path}`} href={mountPath(p.mount, l.path)}>
              {l.label[i]}
            </Link>
          )),
        ])}
        <span>© 2026 Axolotl</span>
      </Links>
    </Foot>
  );
}

const Foot = styled(motion.footer)`
  display: flex;
  align-items: center;
  gap: 24px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 40px 48px;
  @media (max-width: 900px) {
    flex-wrap: wrap;
    padding: 28px 20px 40px;
  }
`;

const Logo = styled.img`
  height: 20px;
  width: auto;
`;

const Rule = styled.span`
  flex: 1;
  height: 1px;
  background: ${(p) => p.theme.line};
  @media (max-width: 900px) {
    display: none;
  }
`;

const Links = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font: 13px ${(p) => p.theme.mono};
  color: ${(p) => p.theme.ink2};
  a {
    color: ${(p) => p.theme.ink};
  }
  a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;
