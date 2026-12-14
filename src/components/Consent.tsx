import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import styled from "styled-components";

import { ease } from "../design/foundation";
import { useConsent } from "../kit/consent";
import { Link, useRoute } from "../router";
import { usePrefs } from "../store";

const text = {
  ko: {
    title: "사이트 사용 분석을 허용할까요?",
    body: [
      "사이트를 고치는 데 쓰려고, 어디를 눌렀고 어디까지 내려 봤는지를 PostHog(미국)로 보내요. 다시 온 방문인지 알 수 있게 쿠키를 하나 저장하고, 기록은 1년 동안 보관돼요.",
      "방문 분석에는 입력한 글자나 화면 녹화를 보내지 않아요. 문의 전송은 별도로 동의해요. 거부해도 사이트는 똑같이 쓸 수 있고, 그때는 쿠키 없이 방문 수만 세요. 바닥글의 「분석 설정」에서 언제든 바꿀 수 있어요.",
    ],
    policy: "개인정보처리방침",
    deny: "거부",
    allow: "허용",
  },
  en: {
    title: "Allow usage analytics?",
    body: [
      "To improve this site, we send what you click and how far you scroll to PostHog (US). We store one cookie to tell repeat visits apart, and keep the records for 1 year.",
      "Analytics excludes typed text and screen recordings. The inquiry form asks separately for consent. If you decline, the site works the same and we only count visits, without cookies. You can change this any time under “Analytics settings” in the footer.",
    ],
    policy: "Privacy policy",
    deny: "Decline",
    allow: "Allow",
  },
};

export function ConsentBanner() {
  const lang = usePrefs((s) => s.lang);
  const { choice, open, decide, reopen } = useConsent();
  const home = useRoute(s => s.path === "/");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);
  const t = text[lang];
  const show = open || (ready && choice === null && navigator.doNotTrack !== "1");
  const actions = (
    <Buttons>
      <button type="button" onClick={() => decide("denied")} aria-pressed={choice === "denied"}>
        {t.deny}
      </button>
      <button type="button" onClick={() => decide("granted")} aria-pressed={choice === "granted"}>
        {t.allow}
      </button>
    </Buttons>
  );

  if (home && show && !open) {
    return (
      <Summary id="consent-summary" role="dialog" aria-labelledby="consent-question"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease }}>
        <div>
          <strong id="consent-question">{t.title}</strong>
          <button type="button" onClick={reopen}>{lang === "ko" ? "분석 쿠키 자세히 보기" : "About analytics cookies"}</button>
        </div>
        {actions}
      </Summary>
    );
  }

  return (
    <AnimatePresence>
      {show && (
        <Card
          role="dialog"
          aria-labelledby="consent-title"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.45, ease }}
        >
          <h2 id="consent-title">{t.title}</h2>
          {t.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link className="policy" href="/privacy">
            {t.policy}
          </Link>
          {actions}
        </Card>
      )}
    </AnimatePresence>
  );
}

const Card = styled(motion.section)`
  position: fixed;
  max-height: calc(100dvh - 40px);
  overflow: auto;
  left: max(20px, env(safe-area-inset-left));
  bottom: max(20px, env(safe-area-inset-bottom));
  z-index: 100;
  display: grid;
  gap: 10px;
  width: min(420px, calc(100vw - 40px));
  padding: 24px 24px 20px;
  border-radius: 24px;
  background: ${(p) => p.theme.card};
  color: ${(p) => p.theme.ink};
  box-shadow:
    0 0 0 1px ${(p) => p.theme.line},
    0 24px 60px -20px rgb(0 0 0 / ${(p) => (p.theme.scheme === "dark" ? 0.7 : 0.22)});
  font-family: ${(p) => p.theme.font};
  h2 {
    margin: 0 0 2px;
    font-size: 17px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  p {
    margin: 0;
    color: ${(p) => p.theme.ink2};
    font-size: 14px;
    line-height: 1.6;
  }
  .policy {
    justify-self: start;
    color: ${(p) => p.theme.ink};
    font-size: 13.5px;
    text-decoration: underline;
    text-decoration-color: ${(p) => p.theme.line};
    text-underline-offset: 4px;
  }
  .policy:hover {
    text-decoration-color: currentColor;
  }
  @media (max-width: 640px) {
    left: max(8px, env(safe-area-inset-left));
    right: max(8px, env(safe-area-inset-right));
    bottom: max(8px, env(safe-area-inset-bottom));
    width: auto;
    padding: 20px 18px 16px;
    border-radius: 22px;
    p {
      font-size: 13.5px;
    }
    .policy {
      margin: -12px 0;
      padding: 12px 0;
    }
  }
`;

const Buttons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 8px;
  button {
    height: 46px;
    border: 0;
    border-radius: 14px;
    background: color-mix(in srgb, currentColor 7%, transparent);
    color: inherit;
    font: 600 15px ${(p) => p.theme.font};
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
  }
  button:hover {
    background: color-mix(in srgb, currentColor 12%, transparent);
  }
  button:active {
    transform: scale(0.98);
  }
`;

const Summary = styled(motion.section)`
  position: fixed;
  z-index: 100;
  bottom: max(1.5rem, env(safe-area-inset-bottom));
  inset-inline: 0;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  width: fit-content;
  max-width: calc(100% - 1rem);
  border-radius: 1rem;
  padding: .75rem .875rem .75rem 1.25rem;
  background: #222326;
  color: #f7f7f4;
  border: 1px solid rgb(255 255 255 / .18);
  font-size: .875rem;
  strong { display: block; font-weight: 550; }
  > div:first-child button {
    background: none; border: none; padding: 0; cursor: pointer;
    color: #bfc0c4; text-decoration: underline; text-underline-offset: .2em; font-size: .82rem;
  }
  ${Buttons} { margin: 0; }
  ${Buttons} button { min-width: 5rem; border-radius: .6rem; }
  @media (max-width: 1100px) {
    bottom: max(.5rem, env(safe-area-inset-bottom));
    padding: .5rem .625rem .5rem .875rem;
    gap: .7rem; font-size: .8rem;
    ${Buttons} button { min-width: 3.75rem; font-size: .82rem; }
  }
`;
