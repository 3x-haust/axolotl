import type { Lang } from "./store";

const ko = {
  nav: { work: "만드는 것", about: "회사" },
  intro: {
    lead: "아홀로틀은 매일 손이 가는 작은 프로그램을 만들어요.",
    rest: "비밀번호 입력처럼 하루에 몇 번씩 하는 귀찮은 일부터 덜어 내고 있어요.",
  },
  work: {
    label: "만드는 것",
    line: "무료 오픈소스 비밀번호 관리자예요.",
    lineRest: "로그인 칸을 누르면 채워 주고, 금고는 내 클라우드 폴더에 둬요.",
    status: "개발 중",
    more: "자세히 보기",
    nextLabel: "다음",
    next: "다음 것도 만들고 있어요. 나오면 여기 올릴게요.",
  },
  ways: {
    label: "일하는 방식",
    items: [
      ["한 가지 일만 해요.", "프로그램 하나가 맡는 일은 하나예요. 기능을 하나 더 넣을지 고민될 때는 대개 빼요."],
      ["서버는 꼭 필요할 때만 둬요.", "서버 없이 되는 일이면 서버를 두지 않아요. 데이터는 쓰는 사람의 기기와 폴더에 있고, 코드는 공개해요."],
      ["마지막 확인은 사람이 해요.", "AI 에이전트가 일을 거들 때도 돈이나 계정이 걸린 일은 사람에게 먼저 물어보게 만들어요."],
    ] as [string, string][],
  },
  facts: [
    ["상호", "아홀로틀 (Axolotl)"],
    ["하는 일", "소프트웨어 개발"],
    ["시작", "2026년 11월"],
    ["곳", "대한민국"],
  ] as [string, string][],
  foot: { security: "Presto 보안" },
  mode: { system: "시스템", light: "밝게", dark: "어둡게" },
};

const en: typeof ko = {
  nav: { work: "Work", about: "Company" },
  intro: {
    lead: "Axolotl makes small programs you reach for every day.",
    rest: "We start with the chores you repeat several times a day, like typing passwords.",
  },
  work: {
    label: "What we make",
    line: "A free, open source password manager.",
    lineRest: "Tap a sign-in field and it fills it. Your vault stays in your own cloud folder.",
    status: "In development",
    more: "Learn more",
    nextLabel: "Next",
    next: "We're building the next one. It will show up here.",
  },
  ways: {
    label: "How we work",
    items: [
      ["One job each.", "Each program does one thing. When we're unsure about adding a feature, we usually leave it out."],
      ["Servers only when needed.", "If something works without a server, we don't add one. Your data stays on your devices and in your folders, and the code is public."],
      ["A person checks last.", "When an AI agent helps out, anything that touches money or accounts asks a person first."],
    ],
  },
  facts: [
    ["Name", "Axolotl (아홀로틀)"],
    ["Field", "Software development"],
    ["Since", "November 2026"],
    ["Based in", "South Korea"],
  ],
  foot: { security: "Presto security" },
  mode: { system: "System", light: "Light", dark: "Dark" },
};

export const copy: Record<Lang, typeof ko> = { ko, en };
