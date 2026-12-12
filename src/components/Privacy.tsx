import styled from "styled-components";

import { company } from "../kit/company";
import { useConsent } from "../kit/consent";
import { usePrefs } from "../store";
import { Reveal } from "./ui";

type Section = { title: string; body: (string | string[])[] };

const copy: Record<"ko" | "en", { title: string; lead: string; effective: string; settings: string; sections: Section[] }> = {
  ko: {
    title: "개인정보처리방침",
    lead: "아홀로틀(Axolotl)이 axolotl.zip에서 어떤 정보를 왜 받고, 얼마나 두고, 어디로 보내는지 적었어요. Presto 앱은 아무 정보도 보내지 않아요.",
    effective: "시행일 2026년 12월 11일",
    settings: "분석 설정 바꾸기",
    sections: [
      {
        title: "1. 받는 정보",
        body: [
          "누구에게나(동의와 관계없이) 받는 것: 본 페이지 주소, 들어온 곳(리퍼러와 링크의 utm 태그), 브라우저·운영체제·기기 종류, 화면 크기, 페이지를 어디까지 내려 봤는지, 다운로드·GitHub 링크를 누른 일, 소개 영상을 소리 켜고 재생한 일. 쿠키나 브라우저 저장소를 쓰지 않고, 개인을 알아볼 수 없는 숫자로만 세요.",
          "「분석 허용」을 고른 분에게서 더 받는 것: 누른 버튼·링크와 화면 속 위치(히트맵), IP 주소로 짐작한 대략적인 지역(나라·도시), 다시 온 방문을 구분하는 무작위 ID(쿠키와 브라우저 저장소에 저장).",
          "받지 않는 것: 이름, 이메일, 입력한 글자, 화면 녹화. IP 주소는 저장하지 않아요.",
        ],
      },
      {
        title: "2. 쓰는 곳",
        body: ["사이트에서 헷갈리는 곳을 찾아 고치고, 다운로드가 얼마나 되는지 보는 데만 써요. 광고나 다른 회사에 파는 데 쓰지 않아요."],
      },
      {
        title: "3. 보관 기간",
        body: ["받은 날부터 1년이 지나면 자동으로 지워져요."],
      },
      {
        title: "4. 국외 이전",
        body: [
          [
            "받는 곳: PostHog, Inc. (미국)",
            "보내는 때와 방법: 사이트를 볼 때 암호화된 연결(HTTPS)로",
            "보내는 정보: 1번에 적은 항목",
            "보관 기간: 1년",
          ],
          "보내고 싶지 않으면 분석을 거부하세요. 브라우저의 「추적 안 함(Do Not Track)」을 켜면 방문 수도 보내지 않아요.",
        ],
      },
      {
        title: "5. 브라우저에 저장하는 것",
        body: [
          [
            "axolotl-prefs: 언어와 밝기 설정",
            "axolotl-consent: 분석 허용·거부 선택",
            "ph_로 시작하는 쿠키·저장소: 분석을 허용한 경우에만",
          ],
        ],
      },
      {
        title: "6. 선택을 바꾸거나 지워 달라고 하기",
        body: [
          "아래 버튼이나 바닥글의 「분석 설정」에서 언제든 바꿀 수 있어요. 허용했던 기록을 지워 달라고 하거나 궁금한 점이 있으면 아래 책임자에게 메일 주세요.",
        ],
      },
      {
        title: "7. 개인정보보호책임자",
        body: [`${company.owner[0]} · ${company.email}`],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    lead: "What Axolotl (아홀로틀) collects on axolotl.zip, why, for how long, and where it goes. The Presto app sends nothing.",
    effective: "Effective December 11, 2026",
    settings: "Change analytics settings",
    sections: [
      {
        title: "1. What we collect",
        body: [
          "From everyone, with or without consent: the page you view, where you came from (referrer and the link's utm tags), browser, OS and device type, screen size, how far down the page you scroll, clicks on download and GitHub links, and playing the intro film with sound. No cookies or browser storage. These are counts that can't identify you.",
          "Also, only if you choose “Allow”: which buttons and links you click and where they are on screen (heatmaps), your rough location (country and city, guessed from your IP address), and a random ID that tells repeat visits apart, kept in a cookie and browser storage.",
          "Never: your name, email, anything you type, or screen recordings. We don't store IP addresses.",
        ],
      },
      {
        title: "2. Why",
        body: ["Only to find what's confusing on the site and to count downloads. We don't use it for ads or sell it."],
      },
      {
        title: "3. How long",
        body: ["Data is deleted automatically 1 year after we receive it."],
      },
      {
        title: "4. Transfer outside Korea",
        body: [
          [
            "Recipient: PostHog, Inc. (United States)",
            "When and how: while you browse, over an encrypted connection (HTTPS)",
            "What: the items in section 1",
            "Kept for: 1 year",
          ],
          "To stop this, decline analytics. With your browser's Do Not Track turned on, we don't send visit counts either.",
        ],
      },
      {
        title: "5. What we store in your browser",
        body: [
          [
            "axolotl-prefs: language and color mode",
            "axolotl-consent: your analytics choice",
            "Cookies and storage starting with ph_: only if you allow analytics",
          ],
        ],
      },
      {
        title: "6. Changing your choice or asking for deletion",
        body: ["Use the button below or “Analytics settings” in the footer at any time. To have data deleted or to ask anything, email the officer below."],
      },
      {
        title: "7. Privacy officer",
        body: [`${company.owner[1]} · ${company.email}`],
      },
    ],
  },
};

export function Privacy() {
  const lang = usePrefs((s) => s.lang);
  const reopen = useConsent((s) => s.reopen);
  const t = copy[lang];
  return (
    <Page>
      <Reveal>
        <h1>{t.title}</h1>
        <p className="lead">{t.lead}</p>
        <p className="date">{t.effective}</p>
      </Reveal>
      {t.sections.map((s, i) => (
        <Reveal key={s.title} delay={Math.min(i, 3) * 0.04}>
          <section>
            <h2>{s.title}</h2>
            {s.body.map((b, j) =>
              Array.isArray(b) ? (
                <ul key={j}>
                  {b.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : (
                <p key={j}>{b}</p>
              ),
            )}
          </section>
        </Reveal>
      ))}
      <Reveal>
        <button type="button" className="settings" onClick={reopen}>
          {t.settings}
        </button>
      </Reveal>
    </Page>
  );
}

const Page = styled.main`
  width: calc(100% - 2 * max(40px, env(safe-area-inset-left), env(safe-area-inset-right)));
  max-width: 720px;
  margin: 0 auto;
  padding: 72px 0 48px;
  h1 {
    margin: 0;
    font: 650 clamp(32px, 5vw, 48px) / 1.15 ${(p) => p.theme.display};
    letter-spacing: -0.03em;
  }
  .lead {
    margin: 20px 0 0;
    color: ${(p) => p.theme.ink2};
    font-size: 18px;
    line-height: 1.6;
  }
  .date {
    margin: 14px 0 0;
    color: ${(p) => p.theme.ink3};
    font-size: 14px;
  }
  section {
    margin-top: 44px;
    padding-top: 28px;
    border-top: 1px solid ${(p) => p.theme.line};
  }
  h2 {
    margin: 0 0 12px;
    font-size: 18px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  section p,
  li {
    color: ${(p) => p.theme.ink2};
    font-size: 15.5px;
    line-height: 1.7;
  }
  section p {
    margin: 0 0 10px;
  }
  ul {
    display: grid;
    gap: 6px;
    margin: 0 0 12px;
    padding: 16px 20px;
    border-radius: 16px;
    background: ${(p) => p.theme.card};
    list-style: none;
  }
  .settings {
    margin-top: 40px;
    height: 46px;
    padding: 0 20px;
    border: 0;
    border-radius: 999px;
    background: ${(p) => p.theme.pill};
    color: ${(p) => p.theme.pillInk};
    font: 600 15px ${(p) => p.theme.font};
    cursor: pointer;
  }
  @media (max-width: 900px) {
    width: calc(100% - 2 * max(20px, env(safe-area-inset-left), env(safe-area-inset-right)));
    padding-top: 48px;
  }
`;
