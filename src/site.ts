import type { ProjectManifest, Text } from "./kit/types";

export const ORIGIN = "https://axolotl.zip";

export type Brand = {
  id: string;
  name: string;
  icon: string;
  iconFallback: string;
  touchIcon: string;
  color: { light: string; dark: string };
};

export type Page = {
  path: string;
  brand: Brand;
  title: Text;
  description: Text;
  image: Text;
  imageAlt: Text;
  schema: Record<string, unknown>;
};

export const projectAsset = (id: string, file: string) => `/projects/${id}/${file}`;

export const pageUrl = (path: string, lang: 0 | 1) => ORIGIN + path + (lang ? "?lang=en" : "");

const axolotl: Brand = {
  id: "axolotl",
  name: "Axolotl",
  icon: "/icons/axolotl.svg",
  iconFallback: "/icons/axolotl-32.png",
  touchIcon: "/icons/axolotl-180.png",
  color: { light: "#f4f4f1", dark: "#0b0c0e" },
};

const organization = {
  "@type": "Organization",
  name: "Axolotl",
  alternateName: "아홀로틀",
  url: `${ORIGIN}/`,
  logo: `${ORIGIN}/icons/axolotl-512.png`,
};

export const mountPath = (mount: string, path: string) => (path ? `${mount}/${path}` : mount);

export function createSite(manifests: ProjectManifest[]) {
  const projects = [...manifests].sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.name.localeCompare(b.name));
  const home: Page = {
    path: "/",
    brand: { ...axolotl, name: "AXOLOTL", color: { light: "#101113", dark: "#101113" } },
    title: ["AXOLOTL · 아홀로틀 크리에이티브 에이전시", "AXOLOTL · Creative Agency"],
    description: [
      "Make Waves. 아이디어를 현실로 만드는 크리에이티브 에이전시. AXOLOTL의 작업과 서비스를 살펴보고 프로젝트를 문의해 보세요.",
      "Make Waves. AXOLOTL is a creative agency turning ideas into experiences through strategy, design, and development. Explore our work and start a project.",
    ],
    image: ["/og/axolotl.png", "/og/axolotl.png"],
    imageAlt: ["AXOLOTL의 은빛 물결 조형물과 Make Waves.", "AXOLOTL · Make Waves. A liquid silver sculpture."],
    schema: { "@context": "https://schema.org", ...organization },
  };
  const privacy: Page = {
    path: "/privacy",
    brand: axolotl,
    title: ["개인정보처리방침 · Axolotl", "Privacy policy · Axolotl"],
    description: [
      "아홀로틀이 axolotl.zip에서 받는 정보, 보관 기간, 국외 이전과 분석 설정을 바꾸는 방법이에요.",
      "What Axolotl collects on axolotl.zip, how long it is kept, where it goes, and how to change your analytics choice.",
    ],
    image: ["/og/axolotl.png", "/og/axolotl.png"],
    imageAlt: home.imageAlt,
    schema: { "@context": "https://schema.org", "@type": "WebPage", url: `${ORIGIN}/privacy`, publisher: organization },
  };
  const pages: Page[] = [home, privacy];
  for (const p of projects) {
    const brand: Brand = {
      id: p.id,
      name: p.name,
      icon: projectAsset(p.id, p.icon.svg),
      iconFallback: projectAsset(p.id, p.icon.png32),
      touchIcon: projectAsset(p.id, p.icon.touch),
      color: p.color,
    };
    for (const page of p.pages) {
      const path = mountPath(p.mount, page.path);
      pages.push({
        path,
        brand,
        title: page.title,
        description: page.description,
        image: (typeof page.image === "string" ? [page.image, page.image] : page.image).map((file) => projectAsset(p.id, file)) as Text,
        imageAlt: page.imageAlt,
        schema: { "@context": "https://schema.org", ...page.schema, url: ORIGIN + path, publisher: organization },
      });
    }
  }
  const pageFor = (path: string) => pages.find((p) => p.path === path) ?? home;
  return { projects, pages, pageFor };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function headFor(page: Page, lang: 0 | 1 = 0) {
  const { brand } = page;
  const url = pageUrl(page.path, lang);
  const title = esc(page.title[lang]);
  const description = esc(page.description[lang]);
  const image = ORIGIN + page.image[lang];
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" hreflang="ko" href="${pageUrl(page.path, 0)}">`,
    `<link rel="alternate" hreflang="en" href="${pageUrl(page.path, 1)}">`,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(page.path, 0)}">`,
    `<link rel="icon" href="${brand.icon}" type="image/svg+xml">`,
    `<link rel="icon" href="${brand.iconFallback}" type="image/png" sizes="32x32">`,
    `<link rel="apple-touch-icon" href="${brand.touchIcon}">`,
    `<meta name="theme-color" content="${brand.color.light}" media="(prefers-color-scheme: light)">`,
    `<meta name="theme-color" content="${brand.color.dark}" media="(prefers-color-scheme: dark)">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${brand.name}">`,
    `<meta property="og:locale" content="${lang ? "en_US" : "ko_KR"}">`,
    `<meta property="og:locale:alternate" content="${lang ? "ko_KR" : "en_US"}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(page.imageAlt[lang])}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<script type="application/ld+json">${JSON.stringify(page.schema).replace(/</g, "\\u003c")}</script>`,
  ].join("\n");
}
