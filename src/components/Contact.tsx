import { useEffect, useState, type FormEvent } from "react";
import styled from "styled-components";

import { breakpoints, radius } from "../design/foundation";
import { company } from "../kit/company";
import { usePrefs } from "../store";
import { Reveal } from "./ui";

const fields = {
  name: ["이름 또는 회사명", "Name or company"],
  email: ["답장 받을 이메일", "Email"],
  type: ["프로젝트 종류", "Project types"],
  summary: ["프로젝트 개요", "Project overview"],
  timeline: ["희망 일정", "Timeline"],
  budget: ["예산 범위", "Budget"],
  references: ["참고 자료 링크", "Reference links"],
};
const services = [
  ["기획", "Strategy"], ["디자인", "Design"], ["개발", "Development"],
  ["기술 솔루션", "Solutions"],
];
const undecided = ["미정", "Not sure"];
const kinds = [...services, undecided];

export function Contact() {
  const ko = usePrefs(s => s.lang === "ko");
  const i = ko ? 0 : 1;
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  useEffect(() => setReady(true), []);
  const [selected, setSelected] = useState<string[]>([]);
  const allSelected = selected.length === services.length;
  const optional = <span>{ko ? "선택" : "Optional"}</span>;

  function toggleKind(value: string) {
    setSelected(active => {
      if (active.includes(value)) return active.filter(kind => kind !== value);
      if (value === undecided[1]) return [value];
      return [...active.filter(kind => kind !== undecided[1]), value];
    });
  }

  async function copyDetails(form: HTMLFormElement) {
    const data = new FormData(form);
    const body = Object.entries(fields).flatMap(([key, label]) => {
      const value = key === "type"
        ? kinds.filter(kind => selected.includes(kind[1])).map(kind => kind[i]).join(", ")
        : String(data.get(key) ?? "").trim();
      return value ? [label[i] + "\r\n" + value] : [];
    }).join("\r\n\r\n");
    if (!body) {
      setStatus(ko ? "복사할 내용을 먼저 입력해 주세요." : "Fill in some details first.");
      return;
    }
    try {
      await navigator.clipboard.writeText(body);
      setStatus(ko ? "내용을 복사했어요. 메일에 붙여 넣어 주세요." : "Copied. Paste it into your email.");
    } catch {
      setStatus(ko ? "복사할 수 없어요. 내용을 직접 복사해 주세요." : "Select and copy your text manually.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      ...Object.fromEntries(data), type: data.getAll("type"),
      collection: data.has("collection"), transfer: data.has("transfer"),
    };
    if (!payload.collection || !payload.transfer) return;

    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload), credentials: "omit", redirect: "error",
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok || (await response.json()).sent !== true) throw new Error();
      form.reset();
      form.querySelector("textarea")?.style.removeProperty("height");
      setSelected([]);
      setStatus(ko ? "문의를 보냈어요. 적어 주신 이메일로 답장드릴게요." : "Inquiry sent. We’ll reply by email.");
    } catch {
      setStatus(ko ? "전송을 확인하지 못했어요. 내용을 복사해 이메일로 보내 주세요." : "We couldn’t confirm delivery. Copy your details and send them by email.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Inquiry className="section split" id="contact">
      <Reveal>
        <h2 id="contact-title">Contact</h2>
        <p className="intro">{ko ? <>어떤 걸 만들고 싶으세요?<br />아이디어만 있어도 좋아요.</> : <>What would you like to build?<br />An idea is enough to start.</>}</p>
        <a href={`mailto:${company.email}`}>{company.email}</a>
      </Reveal>
      <Reveal className="form-wrap" delay={.08}>
        <form aria-labelledby="contact-title" className="ph-no-capture" onSubmit={submit} onInput={() => setStatus("")}
          aria-busy={sending} method="post" action="/api/contact">
          <fieldset className="fields" disabled={!ready || sending}>
            <div className="pair">
              <div>
                <label htmlFor="name">{fields.name[i]}</label>
                <input id="name" name="name" autoComplete="name" maxLength={90} pattern=".*\S.*" required
                  placeholder={ko ? "이름이나 회사명" : "Your name or company"} />
              </div>
              <div>
                <label htmlFor="email">{fields.email[i]}</label>
                <input id="email" name="email" type="email" autoComplete="email" maxLength={254} spellCheck={false} required
                  placeholder="name@company.com" />
              </div>
            </div>
            <fieldset>
              <legend>{fields.type[i]}<span>{ko ? "복수 선택 가능" : "Choose one or more"}</span></legend>
              <button className="select-all" type="button" onClick={() => {
                setSelected(allSelected ? [] : services.map(kind => kind[1]));
                setStatus("");
              }}>
                {allSelected ? (ko ? "전체 해제" : "Clear all") : (ko ? "전체 선택" : "Select all")}
              </button>
              <div className="choices">
                {kinds.map(([kr, en]) => (
                  <label key={en}>
                    <input type="checkbox" name="type" value={en} checked={selected.includes(en)}
                      onChange={() => toggleKind(en)}
                      ref={input => {
                        if (en === services[0][1]) input?.setCustomValidity(selected.length ? "" :
                          ko ? "프로젝트 종류를 하나 이상 골라 주세요." : "Choose at least one project type.");
                      }} />
                    {ko ? kr : en}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="summary">{fields.summary[i]}</label>
              <textarea id="summary" name="summary" rows={4} maxLength={1200} required
                placeholder={ko ? "만들고 싶은 제품이나 해결하고 싶은 문제를 들려주세요." : "Tell us about your idea or the problem you want to solve."}
                onInput={e => {
                  const field = e.currentTarget;
                  field.setCustomValidity(field.value.trim() ? "" : ko ? "프로젝트 내용을 적어 주세요." : "Describe your project.");
                  field.style.height = "auto";
                  field.style.height = field.scrollHeight + "px";
                }} />
            </div>
            <div className="pair">
              <div>
                <label htmlFor="timeline">{fields.timeline[i]}</label>
                <input id="timeline" name="timeline" maxLength={120} pattern=".*\S.*" required
                  placeholder={ko ? "예) 3개월 이내, 미정" : "e.g. In 3 months or TBD"} />
              </div>
              <div>
                <label htmlFor="budget">{fields.budget[i]}{optional}</label>
                <input id="budget" name="budget" maxLength={90} placeholder={ko ? "예) 500만 원 내외" : "Approximate budget"} />
              </div>
            </div>
            <div>
              <label htmlFor="references">{fields.references[i]}{optional}</label>
              <input id="references" name="references" maxLength={500} placeholder="https://" spellCheck={false} />
            </div>
            <div className="permissions">
              <p id="contact-notice">
                {ko ? <>문의를 보내면 이름 또는 회사명, 이메일, 프로젝트 정보가 암호화되어 미국 PostHog로 전송돼요. 답변을 위해 1년간 보관해요. 동의하지 않으면 <a href={`mailto:${company.email}`}>이메일로 문의</a>해 주세요.</>
                  : <>To reply, we send your name or company, email and project details to PostHog in the US over HTTPS when you submit. We keep them for one year. To skip the form, <a href={`mailto:${company.email}`}>email us</a>.</>}
                {" "}<a href={ko ? "/privacy?lang=ko" : "/privacy?lang=en"} target="_blank" rel="noopener noreferrer">{ko ? "개인정보처리방침" : "Privacy policy"}</a>
              </p>
              <label>
                <input type="checkbox" name="collection" required aria-describedby="contact-notice" />
                {ko ? "개인정보 수집·이용에 동의해요" : "I agree to the collection and use of my details."}
              </label>
              <label>
                <input type="checkbox" name="transfer" required aria-describedby="contact-notice" />
                {ko ? "개인정보 국외 이전에 동의해요 (미국)" : "I agree to transfer my details to PostHog in the US."}
              </label>
            </div>
            <div className="send">
              <button type="submit">{sending ? (ko ? "보내는 중…" : "Sending…") : (ko ? "문의 보내기" : "Send inquiry")}</button>
              <button type="button" onClick={e => copyDetails(e.currentTarget.form!)}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2h1"/>
                </svg>
                {ko ? "내용 복사" : "Copy details"}
              </button>
            </div>
          </fieldset>
          <p role="status">{status}</p>
        </form>
      </Reveal>
    </Inquiry>
  );
}

const Inquiry = styled.section`
  --surface: rgb(255 255 255 / .055);
  --edge: rgb(255 255 255 / .12);
  background: var(--night);
  color: var(--white);
  color-scheme: dark;
  .intro { margin: 2rem 0 1.5rem; }
  a { display: inline-flex; align-items: center; gap: .5rem; border-bottom: 1px solid var(--line-strong); }
  .form-wrap, fieldset, .pair > div { min-width: 0; }
  .fields { display: grid; gap: 1.6rem; }
  .pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
  fieldset, legend { margin: 0; border: 0; padding: 0; }
  label, legend { display: block; font-size: .94rem; font-weight: 550; margin-bottom: .55rem; }
  label span, legend span { color: var(--gray); font-size: .82rem; font-weight: 400; margin-left: .5rem; }
  input:not([type=checkbox]), textarea {
    font: inherit; font-size: max(1rem, 1em); color: inherit; line-height: 1.55;
    display: block; width: 100%; min-height: 3.25rem;
    appearance: none; background: var(--surface); border: 0;
    border-radius: ${radius.md}px; padding: .95rem 1.1rem;
    outline: 1px solid var(--edge); outline-offset: -1px;
    transition: background-color .3s, outline-color .3s;
    &:hover { outline-color: var(--line); }
    &:focus { background: rgb(255 255 255 / .08); outline-color: var(--line-strong); }
    &::placeholder { color: var(--gray); opacity: .9; }
    &::selection { background: var(--white); color: var(--night); }
  }
  textarea { resize: none; min-height: 8rem; max-height: 22rem; }
  fieldset { position: relative; }
  fieldset .select-all {
    position: absolute; right: 0; bottom: 100%; min-height: 2.5rem; padding-bottom: .55rem;
    font-size: .875rem; color: var(--gray); text-decoration: underline; text-underline-offset: .25em;
  }
  fieldset .select-all:hover { color: var(--white); }
  .choices { display: flex; gap: .5rem; flex-wrap: wrap; }
  .choices label {
    position: relative; border-radius: var(--round); margin: 0; padding: .7rem 1.2rem;
    font-weight: 450; border: 1px solid var(--line); cursor: pointer;
    transition: color .3s, background-color .3s, border-color .3s;
    &:hover { border-color: var(--line-strong); }
    &:has(:checked) { background: var(--white); color: var(--night); }
    &:has(:focus-visible) { outline: 2px solid var(--white); outline-offset: .2rem; }
  }
  .choices input[type=checkbox] { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  .permissions p { font-size: .875rem; color: var(--gray); line-height: 1.7; margin-bottom: .75rem; word-break: keep-all; }
  .permissions a { color: var(--white); display: inline; }
  .permissions label { display: flex; word-break: keep-all; align-items: center; gap: .65rem; margin: 0; padding: .55rem 0; cursor: pointer; font-size: .9rem; font-weight: 450; }
  .permissions input { margin: 0; flex: none; width: 1.1rem; height: 1.1rem; accent-color: var(--white); cursor: pointer; }
  .send button:disabled { opacity: .6; cursor: wait; }
  .send { display: flex; align-items: center; gap: 1.5rem; }
  .send button { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-height: 3.25rem; }
  .send button:first-child {
    border-radius: var(--round); padding: .875rem 1.6rem; font-weight: 600;
    background: var(--white); color: var(--night);
  }
  .send button:first-child:hover { background: var(--gray); }
  .send button:first-child:focus-visible { outline-color: var(--white); }
  .send button:last-child:hover { color: var(--gray); }
  p[role="status"] { font-size: .875rem; color: var(--white); margin-top: .9rem; }
  p[role="status"]:empty { margin: 0; }
  @media (max-width: ${breakpoints.phone}px) {
    .fields, .pair { gap: 1.2rem; }
    .pair { grid-template-columns: 1fr; }
    .choices { gap: .375rem; }
    .choices label { padding: .7rem clamp(.55rem, 3vw, 1rem); font-size: .88rem; }
    .send { gap: 1rem; font-size: .94rem; flex-wrap: wrap; }
    .send button:first-child { padding-inline: 1.15rem; }
  }
  @media (max-width: 380px) { legend span { display: block; margin-left: 0; } }
`;
