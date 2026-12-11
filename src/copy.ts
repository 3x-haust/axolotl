import type { Lang } from "./store";

const ko = {
  nav: { work: "만드는 것", about: "만드는 사람" },
  intro: {
    title: ["매일 하는 귀찮은 일,", "하나씩 덜어 내요."],
    body: "아홀로틀은 한 가지 일만 하는 작은 프로그램을 만들어요. 비밀번호 입력, 한/영 전환, 꽉 찬 메뉴 막대 같은 것부터요.",
    count: (n: number) => `지금 ${n}개를 만들고 있어요`,
    since: "2026년 11월부터",
  },
  work: {
    label: "만드는 것",
    next: "다음 것",
    nextLine: "만들고 있어요. 나오면 여기 올릴게요.",
    open: "열기",
  },
  note: {
    label: "만드는 사람",
    hello: "안녕하세요, 아홀로틀을 만드는 유성윤이에요.",
    lead: "만들 때 지키는 건 세 가지예요.",
    items: [
      ["한 가지 일만 해요.", "프로그램 하나가 맡는 일은 하나예요. 기능을 더 넣을지 고민되면 대개 빼요."],
      ["서버는 꼭 필요할 때만 둬요.", "서버 없이 되는 일이면 서버를 두지 않아요. 데이터는 쓰는 사람의 기기와 폴더에 있고, 코드는 공개해요."],
      ["마지막 확인은 사람이 해요.", "AI 에이전트가 일을 거들어도, 돈이나 계정이 걸린 일은 사람에게 먼저 물어봐요."],
    ] as [string, string][],
    sign: "유성윤, 아홀로틀 대표",
  },
  facts: [
    ["상호", "아홀로틀 (Axolotl)"],
    ["하는 일", "소프트웨어 개발"],
    ["시작", "2026년 11월"],
    ["곳", "대한민국"],
  ] as [string, string][],
  mode: { system: "시스템", light: "밝게", dark: "어둡게" },
};

const en: typeof ko = {
  nav: { work: "Work", about: "Maker" },
  intro: {
    title: ["Small daily chores,", "gone one at a time."],
    body: "Axolotl makes small programs that each do one job. Typing passwords, switching keyboard languages, a crowded menu bar: that kind of thing.",
    count: (n: number) => `${n} programs in the works`,
    since: "Since November 2026",
  },
  work: {
    label: "What we make",
    next: "Next",
    nextLine: "Already on the bench. It shows up here when it's ready.",
    open: "Open",
  },
  note: {
    label: "Who makes it",
    hello: "Hi, I'm Sungyun Lyu. I make Axolotl.",
    lead: "Three rules I keep while building.",
    items: [
      ["One job each.", "Each program does one thing. When I'm unsure about a feature, I usually leave it out."],
      ["Servers only when needed.", "If it works without a server, there isn't one. Your data stays on your devices and in your folders, and the code is public."],
      ["A person checks last.", "When an AI agent helps out, anything that touches money or accounts asks a person first."],
    ],
    sign: "Sungyun Lyu, Axolotl",
  },
  facts: [
    ["Name", "Axolotl (아홀로틀)"],
    ["Field", "Software development"],
    ["Since", "November 2026"],
    ["Based in", "South Korea"],
  ],
  mode: { system: "System", light: "Light", dark: "Dark" },
};

export const copy: Record<Lang, typeof ko> = { ko, en };
