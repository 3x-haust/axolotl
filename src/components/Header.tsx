import { motion } from "motion/react";
import styled from "styled-components";

import lockupBlack from "../assets/lockup-black.png";
import lockupWhite from "../assets/lockup-white.png";
import { projects } from "../projects";
import { Link } from "../router";
import { usePrefs } from "../store";
import { Pill, useCopy, usePick } from "./ui";
import { ease } from "../design/foundation";

export function Header() {
  const t = useCopy();
  const pick = usePick();
  const { mode, cycleMode, lang, setLang } = usePrefs();

  return (
    <Bar initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: ease }}>
      <Link href="/" aria-label="Axolotl">
        <Logo src={pick(lockupBlack, lockupWhite)} width={1856} height={508} alt="Axolotl" />
      </Link>
      <Nav>
        <NavLink href="/#work">{t.nav.work}</NavLink>
        <NavLink href="/#about">{t.nav.about}</NavLink>
        <Toggle type="button" onClick={() => setLang(lang === "ko" ? "en" : "ko")}>
          {lang === "ko" ? "EN" : "한국어"}
        </Toggle>
        <Toggle type="button" onClick={cycleMode} aria-label={t.mode[mode]} title={t.mode[mode]}>
          <ModeIcon mode={mode} />
        </Toggle>
        {projects[0] && (
          <Pill as={Link} href={projects[0].mount}>
            {projects[0].name}
          </Pill>
        )}
      </Nav>
    </Bar>
  );
}

function ModeIcon({ mode }: { mode: "system" | "light" | "dark" }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      {mode === "light" && (
        <>
          <circle cx="10" cy="10" r="3.6" />
          <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M4.7 15.3 6 14M14 6l1.3-1.3" strokeLinecap="round" />
        </>
      )}
      {mode === "dark" && <path d="M16 12.5A6.5 6.5 0 0 1 7.5 4a6.5 6.5 0 1 0 8.5 8.5Z" strokeLinejoin="round" />}
      {mode === "system" && (
        <>
          <circle cx="10" cy="10" r="6.5" />
          <path d="M10 3.5a6.5 6.5 0 0 1 0 13Z" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

const Bar = styled(motion.header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 40px;
  @media (max-width: 900px) {
    padding: 22px 20px;
  }
`;

const Logo = styled.img`
  height: 30px;
  width: auto;
  @media (max-width: 900px) {
    height: 26px;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14.5px;
  ${Pill} {
    height: 36px;
    padding: 0 16px;
    font-size: 14.5px;
    margin-left: 6px;
  }
`;

const NavLink = styled(Link)`
  padding: 6px 12px;
  border-radius: 999px;
  color: ${(p) => p.theme.ink2};
  &:hover {
    color: ${(p) => p.theme.ink};
  }
  @media (max-width: 900px) {
    display: none;
  }
`;

const Toggle = styled.button`
  display: inline-grid;
  place-items: center;
  min-width: 34px;
  height: 34px;
  padding: 0 8px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: ${(p) => p.theme.ink2};
  font: inherit;
  cursor: pointer;
  &:hover {
    color: ${(p) => p.theme.ink};
    background: ${(p) => p.theme.line};
  }
`;
