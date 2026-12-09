const shared = {
  font: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard", "Segoe UI", "Malgun Gothic", system-ui, sans-serif`,
  display: `"SF Pro Display", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard", "Segoe UI", "Malgun Gothic", system-ui, sans-serif`,
  mono: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`,
};

export type Theme = typeof shared & {
  scheme: "light" | "dark";
  page: string;
  card: string;
  ink: string;
  ink2: string;
  ink3: string;
  line: string;
  pill: string;
  pillInk: string;
  ok: string;
  tile: string;
  stage: string;
};

export const light: Theme = {
  ...shared,
  scheme: "light",
  page: "#f4f4f1",
  card: "#ffffff",
  ink: "#141517",
  ink2: "#74767c",
  ink3: "#a3a5aa",
  line: "rgb(20 22 30 / 0.1)",
  pill: "#141517",
  pillInk: "#ffffff",
  ok: "#1f9d5c",
  tile: "linear-gradient(180deg, #ffffff, #eef2ef)",
  stage:
    "radial-gradient(90% 120% at 100% 0%, #d9d3f6 0%, transparent 55%), radial-gradient(80% 100% at 0% 100%, #c9efd9 0%, transparent 60%), linear-gradient(140deg, #e4f4ec, #d4ecef 55%, #dcd7f5)",
};

export const dark: Theme = {
  ...shared,
  scheme: "dark",
  page: "#0b0c0e",
  card: "#151618",
  ink: "#ececef",
  ink2: "#8d8f96",
  ink3: "#5f6168",
  line: "rgb(255 255 255 / 0.09)",
  pill: "#ececef",
  pillInk: "#0b0c0e",
  ok: "#6fe398",
  tile: "linear-gradient(180deg, #19201d, #0f1412)",
  stage:
    "radial-gradient(90% 120% at 100% 0%, rgb(126 110 214 / 0.32) 0%, transparent 55%), radial-gradient(80% 100% at 0% 100%, rgb(47 201 118 / 0.22) 0%, transparent 60%), linear-gradient(140deg, #10201a, #0f1e23 55%, #1a1730)",
};
