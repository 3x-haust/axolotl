import type { Lang } from "./store";

const ko = {
  nav: { work: "만드는 것", about: "회사" },
  intro: {
    lead: "아홀로틀은 매일 쓰는 도구를 작고 단단하게 만들어요.",
    rest: "귀찮은 일은 소프트웨어가 하고, 사람은 하던 일을 계속하게요.",
  },
  work: {
    label: "만드는 것",
    line: "무료 오픈소스 비밀번호 관리자.",
    lineRest: "서버도 계정도 없이, 어디서나 대신 채워요.",
    status: "개발 중",
    more: "자세히 보기",
    nextLabel: "다음",
    next: "다음 도구를 만들고 있어요. 나오면 여기에 올릴게요.",
  },
  ways: {
    label: "일하는 방식",
    items: [
      ["작게, 확실하게.", "한 가지 일을 끝까지 잘하는 도구를 만들어요. 기능을 늘리기보다 덜 신경 쓰게 만드는 쪽을 골라요."],
      ["내 것은 내 기기에.", "서버 없이 되는 일은 서버 없이 해요. 데이터는 쓰는 사람이 가진 곳에 두고, 코드는 공개해요."],
      ["사람과 에이전트가 같이.", "AI 에이전트가 일을 도와도, 마지막 결정과 확인은 사람이 하게 만들어요."],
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
    lead: "Axolotl makes small, sturdy tools for every day.",
    rest: "Software does the tedious part, so people can keep doing theirs.",
  },
  work: {
    label: "What we make",
    line: "A free, open source password manager.",
    lineRest: "No server, no account. It fills in for you, everywhere.",
    status: "In development",
    more: "Learn more",
    nextLabel: "Next",
    next: "The next tool is in the works. It will show up here.",
  },
  ways: {
    label: "How we work",
    items: [
      ["Small and certain.", "Tools that do one job all the way. We pick less to think about over more features."],
      ["Yours stays yours.", "If it works without a server, it runs without one. Data lives where its owner keeps it, and the code is open."],
      ["People and agents, together.", "AI agents can help with the work, but a person makes the final call."],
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
