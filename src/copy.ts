import type { Lang } from "./store";

const ko = {
  nav: { work: "만드는 것", about: "회사" },
  intro: {
    lead: "아홀로틀은 매일 손이 가는 작은 프로그램을 만들어요.",
    rest: "비밀번호 입력처럼 하루에 몇 번씩 하는 귀찮은 일부터 덜어 내고 있어요.",
  },
  work: {
    label: "만드는 것",
    more: "자세히 보기",
    next: "다음 것도 만들고 있어요. 나오면 이 아래에 올릴게요.",
  },
  ways: {
    label: "일하는 방식",
    items: [
      ["프로그램 하나에는 일 하나만 맡겨요.", "기능을 하나 더 넣을지 고민되면 대개 빼요."],
      ["서버 없이 되는 일이면 서버를 두지 않아요.", "데이터는 쓰는 분의 기기와 폴더에 두고, 코드는 공개해요."],
      ["마지막 확인은 사람이 해요.", "AI 에이전트가 일을 거들어도, 돈이나 계정이 걸린 일은 사람에게 먼저 물어보게 만들어요."],
    ] as [string, string][],
    sign: "유성윤 드림",
  },
  facts: "아홀로틀 (Axolotl) · 소프트웨어 개발 · 2026년 11월 시작 · 대한민국",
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
    more: "Learn more",
    next: "The next one is on the bench. It will show up right here.",
  },
  ways: {
    label: "How we work",
    items: [
      ["Each program gets one job.", "When I'm not sure about a feature, I usually leave it out."],
      ["If it works without a server, there isn't one.", "Your data stays on your own devices and folders, and the code is public."],
      ["A person checks last.", "When an AI agent helps out, anything that touches money or accounts asks a person first."],
    ],
    sign: "Sungyun Lyu",
  },
  facts: "Axolotl (아홀로틀) · Software development · Since November 2026 · South Korea",
  mode: { system: "System", light: "Light", dark: "Dark" },
};

export const copy: Record<Lang, typeof ko> = { ko, en };
