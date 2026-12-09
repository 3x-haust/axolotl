import styled from "styled-components";

import logoBlack from "../assets/logotype-black.png";
import logoWhite from "../assets/logotype-white.png";
import { SiteFooter } from "../kit/company";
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
    <Wrap>
      <SiteFooter
        lang={lang}
        width={1200}
        brand={
          <Link href="/" aria-label="Axolotl">
            <Logo src={pick(logoBlack, logoWhite)} width={1256} height={314} alt="Axolotl" />
          </Link>
        }
        line={i === 0 ? "매일 손이 가는 작은 프로그램을 만들어요." : "We make small programs you reach for every day."}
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
