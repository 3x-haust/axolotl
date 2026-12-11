export type Scheme = "light" | "dark";

export const fonts = {
  text: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Apple SD Gothic Neo", "Pretendard", "Segoe UI", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif`,
  display: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Apple SD Gothic Neo", "Pretendard", "Segoe UI", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif`,
  mono: `ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, "Apple SD Gothic Neo", "Pretendard", "Malgun Gothic", "Noto Sans KR", monospace`,
};

export const radius = { sm: 8, md: 14, lg: 20, xl: 28, pill: 999 };

export const breakpoints = { phone: 640, tablet: 960, desktop: 1180 };

export const ease = [0.22, 1, 0.36, 1] as const;

export const motionPresets = {
  rise: {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -40px 0px" },
    transition: { duration: 0.5, ease },
  },
  enter: (i = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.06 * i, ease },
  }),
  item: (i = 0) => ({
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -40px 0px" },
    transition: { duration: 0.5, delay: 0.05 * i, ease },
  }),
  page: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.45, ease: "easeOut" },
  },
} as const;

export function cssVars(tokens: Record<string, string | number>) {
  return Object.entries(tokens)
    .map(([k, v]) => `--${k}: ${v};`)
    .join("\n");
}
