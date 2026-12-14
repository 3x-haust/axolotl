import styled from "styled-components";

import logoBlack from "../assets/logotype-black.png";
import logoWhite from "../assets/logotype-white.png";
import { SiteFooter } from "../kit/company";
import { projects } from "../projects";
import { Link } from "../router";
import { mountPath } from "../site";
import { usePrefs } from "../store";
import { useCopy, usePick } from "./ui";

export function Footer({ home = false }: { home?: boolean }) {
  const { lang, mode, cycleMode } = usePrefs();
  const t = useCopy();
  const i = lang === "ko" ? 0 : 1;
  const pick = usePick();
  return (
    <Wrap>
      <SiteFooter
        lang={lang}
        width={1200}
        brand={
          <Link href={home ? "#home" : "/"} aria-label="Axolotl">
            <Logo loading="lazy" decoding="async" src={pick(logoBlack, logoWhite)} width={1256} height={314} alt="Axolotl" />
          </Link>
        }
        line="Make Waves."
        aside={home && <button type="button" onClick={cycleMode}>{i === 0 ? "화면 " : "Theme "}{t.mode[mode]}</button>}
        nav={projects.flatMap((p) => [
          <Link key={p.id} href={p.mount}>
            {p.name}
          </Link>,
          ...(p.links ?? []).map((l) => (
            <Link key={`${p.id}/${l.path}`} href={mountPath(p.mount, l.path)}>
              {l.label[i]}
            </Link>
          )),
        ])}
      />
    </Wrap>
  );
}

const Wrap = styled.div`
  color: ${(p) => p.theme.ink};
`;

const Logo = styled.img`
  display: block;
  height: 24px;
  width: auto;
`;
