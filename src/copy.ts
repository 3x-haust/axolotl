import type { Lang } from "./store";

const ko = {
  work: {
    label: "만드는 것",
    more: "자세히 보기",
  },
  mode: { system: "시스템", light: "밝게", dark: "어둡게" },
};

const en: typeof ko = {
  work: {
    label: "What we make",
    more: "Learn more",
  },
  mode: { system: "System", light: "Light", dark: "Dark" },
};

export const copy: Record<Lang, typeof ko> = { ko, en };
