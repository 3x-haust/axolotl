import { motion } from "motion/react";
import styled from "styled-components";

import logoBlack from "../assets/logotype-black.png";
import logoWhite from "../assets/logotype-white.png";
import { ease } from "../design/foundation";
import { Legal, Socials } from "../kit/company";
import { projects } from "../projects";
import { Link } from "../router";
import { mountPath } from "../site";
import { usePrefs } from "../store";
import { usePick } from "./ui";

export function Footer() {
  const lang = usePrefs((s) => s.lang);
  const i = lang === "ko" ? 0 : 1;
  const pick = usePick();
  return (
    <Foot initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
      <Main>
        <Link href="/" aria-label="Axolotl">
          <Logo src={pick(logoBlack, logoWhite)} width={1256} height={314} alt="Axolotl" />
        </Link>
        <Nav aria-label={i === 0 ? "바닥글" : "Footer"}>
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
        </Nav>
        <Legal lang={lang} />
      </Main>
      <Socials />
    </Foot>
  );
}

const Foot = styled(motion.footer)`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 40px 64px;
  width: calc(100% - 80px);
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 0 64px;
  color: ${(p) => p.theme.ink};
  border-top: 1px solid ${(p) => p.theme.line};
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 32px;
    width: calc(100% - 40px);
    padding: 40px 0 48px;
  }
`;

const Main = styled.div`
  min-width: 0;
  display: grid;
  align-content: start;
  gap: 24px;
`;

const Logo = styled.img`
  display: block;
  height: 22px;
  width: auto;
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font-size: 14px;
  a {
    color: ${(p) => p.theme.ink2};
    text-decoration: none;
  }
  a:hover {
    color: ${(p) => p.theme.ink};
  }
`;
