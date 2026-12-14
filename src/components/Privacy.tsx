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
    effective: "시행일 2026년 12월 14일",
    settings: "분석 설정 바꾸기",
    sections: [
      {
        title: "1. 받는 정보",
        body: [
          "누구에게나(동의와 관계없이) 받는 것: 본 페이지 주소, 들어온 곳(리퍼러와 링크의 utm 태그), 브라우저·운영체제·기기 종류, 화면 크기, 페이지를 어디까지 내려 봤는지, 다운로드·GitHub 링크를 누른 일, 소개 영상을 소리 켜고 재생한 일. 쿠키나 브라우저 저장소를 쓰지 않고, 개인을 알아볼 수 없는 숫자로만 세요.",
          "「분석 허용」을 고른 분에게서 더 받는 것: 누른 버튼·링크와 화면 속 위치(히트맵), IP 주소로 짐작한 대략적인 지역(나라·도시), 다시 온 방문을 구분하는 무작위 ID(쿠키와 브라우저 저장소에 저장).",
          "방문 분석에는 이름, 이메일, 입력한 글자와 화면 녹화를 포함하지 않아요. IP 주소는 저장하지 않아요.",
          "프로젝트 문의는 방문 분석과 별개예요. 수집·이용과 국외 이전에 각각 동의하고 문의를 보내면 이름 또는 회사명, 답장 받을 이메일, 프로젝트 종류와 개요, 희망 일정, 입력한 경우에만 예산과 참고 링크를 받아요. 동의 내역과 제출 시각도 함께 기록해요. 입력하거나 복사만 하면 보내지 않아요.",
        ],
      },
      {
        title: "2. 쓰는 곳",
        body: ["방문 기록은 사이트를 개선하고 다운로드 수를 확인하는 데 써요. 문의 정보는 내용을 검토하고 답장하는 데만 써요. 광고나 다른 회사에 파는 데 쓰지 않아요."],
      },
      {
        title: "3. 보관 기간",
        body: ["방문 기록과 문의 정보는 받은 날부터 1년간 보관해요."],
      },
      {
        title: "4. 국외 이전",
        body: [
          [
            "받는 곳: PostHog, Inc. (미국) · privacy@posthog.com",
            "보내는 때와 방법: 방문 기록은 사이트 이용 시, 문의 정보는 문의 제출 시 암호화된 연결(HTTPS)로 보내요.",
            "보내는 정보와 목적: 1번의 방문 기록은 사이트 분석에 쓰고, 문의 정보는 답변을 위해 보관해요.",
            "보관 기간: 1년",
          ],
          "방문 분석 허용 여부는 문의 전송에 영향을 주지 않아요. 브라우저의 「추적 안 함(Do Not Track)」을 켜면 방문 수도 보내지 않아요.",
          `문의 정보 수집·이용이나 국외 이전을 거부할 수 있어요. 동의하지 않으면 웹 양식으로는 보낼 수 없지만 ${company.email}로 직접 문의할 수 있어요.`,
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
    effective: "Effective December 14, 2026",
    settings: "Change analytics settings",
    sections: [
      {
        title: "1. What we collect",
        body: [
          "From everyone, with or without consent: the page you view, where you came from (referrer and the link's utm tags), browser, OS and device type, screen size, how far down the page you scroll, clicks on download and GitHub links, and playing the intro film with sound. No cookies or browser storage. These are counts that can't identify you.",
          "Also, only if you choose “Allow”: which buttons and links you click and where they are on screen (heatmaps), your rough location (country and city, guessed from your IP address), and a random ID that tells repeat visits apart, kept in a cookie and browser storage.",
          "Analytics excludes your name, email, typed text and screen recordings. We don't store IP addresses.",
          "Only when you agree separately to collection and transfer and send an inquiry, we receive your name or company, email, project types, overview, timeline and any budget or links you provide. We record your consent and the submission time. Typing or copying sends nothing.",
        ],
      },
      {
        title: "2. Why",
        body: ["We use analytics to improve the site and count downloads. We use inquiry details only to review and answer your request. We don't use it for ads or sell it."],
      },
      {
        title: "3. How long",
        body: ["We keep analytics and inquiry data for one year from receipt."],
      },
      {
        title: "4. Transfer outside Korea",
        body: [
          [
            "Recipient: PostHog, Inc. (United States) · privacy@posthog.com",
            "When and how: analytics as you browse and inquiries when you submit, over HTTPS",
            "Data and purpose: the visit data in section 1 for analytics and the inquiry data for storage so we can respond",
            "Kept for: 1 year",
          ],
          "Your analytics choice does not affect inquiry submission. With your browser's Do Not Track turned on, we don't send visit counts either.",
          `You may decline collection or transfer. If you do, the form cannot send your inquiry. You can email ${company.email} directly.`,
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
