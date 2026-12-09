export const ORIGIN = "https://axolotl.zip";

export type Text = [ko: string, en: string];

export type ProjectId = "axolotl" | "presto";

export type Project = {
  id: ProjectId;
  name: string;
  icon: string;
  iconFallback: string;
  touchIcon: string;
  color: { light: string; dark: string };
};

export type Page = {
  path: string;
  project: ProjectId;
  title: Text;
  description: Text;
  image: string;
  imageAlt: Text;
  schema: Record<string, unknown>;
};

export const projects: Record<ProjectId, Project> = {
  axolotl: {
    id: "axolotl",
    name: "Axolotl",
    icon: "/icons/axolotl.svg",
    iconFallback: "/icons/axolotl-32.png",
    touchIcon: "/icons/axolotl-180.png",
    color: { light: "#f4f4f1", dark: "#0b0c0e" },
  },
  presto: {
    id: "presto",
    name: "Presto",
    icon: "/icons/presto.svg",
    iconFallback: "/icons/presto-32.png",
    touchIcon: "/icons/presto-180.png",
    color: { light: "#ffffff", dark: "#0b0c0e" },
  },
};

const organization = {
  "@type": "Organization",
  name: "Axolotl",
  alternateName: "아홀로틀",
  url: `${ORIGIN}/`,
  logo: `${ORIGIN}/icons/axolotl-512.png`,
};

export const pages: Page[] = [
  {
    path: "/",
    project: "axolotl",
    title: ["Axolotl · 아홀로틀", "Axolotl"],
    description: [
      "아홀로틀은 매일 손이 가는 작은 프로그램을 만들어요. 첫 번째는 무료 오픈소스 비밀번호 관리자 Presto예요.",
      "Axolotl makes small programs you reach for every day. The first one is Presto, a free, open source password manager.",
    ],
    image: "/og/axolotl.png",
    imageAlt: ["아홀로틀 로고", "The Axolotl logo"],
    schema: { "@context": "https://schema.org", ...organization },
  },
  {
    path: "/presto",
    project: "presto",
    title: ["Presto: 무료 오픈소스 비밀번호 관리자", "Presto: free, open source password manager"],
    description: [
      "무료 오픈소스 비밀번호 관리자예요. 로그인 칸을 누르면 채워 주고, 금고는 암호화해서 내 클라우드 폴더에 둬요.",
      "A free, open source password manager. Tap a sign-in field and it fills it. Your vault stays encrypted in your own cloud folder.",
    ],
    image: "/og/presto.png",
    imageAlt: ["Presto 앱 화면", "The Presto app"],
    schema: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Presto",
      applicationCategory: "SecurityApplication",
      operatingSystem: "macOS, Windows, Linux, iOS, Android",
      offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
      license: "https://opensource.org/license/mit",
      url: `${ORIGIN}/presto`,
      publisher: organization,
    },
  },
  {
    path: "/presto/security",
    project: "presto",
    title: ["보안 설계 · Presto", "Security design · Presto"],
    description: [
      "Presto가 금고를 어떻게 잠그는지 적었어요. 키 설계, 암호 알고리즘, 클라우드와 에이전트가 볼 수 있는 것, 아직 안 된 것까지요.",
      "How Presto locks your vault: the key design, the algorithms, what the cloud and AI agents can see, and what is not done yet.",
    ],
    image: "/og/presto-security.png",
    imageAlt: ["Presto 보안 설계", "Presto security design"],
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Presto 보안 설계",
      url: `${ORIGIN}/presto/security`,
      publisher: organization,
    },
  },
];

export const pageFor = (path: string) => pages.find((p) => p.path === path) ?? pages[0];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function headFor(page: Page, lang: 0 | 1 = 0) {
  const project = projects[page.project];
  const url = ORIGIN + page.path;
  const title = esc(page.title[lang]);
  const description = esc(page.description[lang]);
  const image = ORIGIN + page.image;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="icon" href="${project.icon}" type="image/svg+xml">`,
    `<link rel="icon" href="${project.iconFallback}" type="image/png" sizes="32x32">`,
    `<link rel="apple-touch-icon" href="${project.touchIcon}">`,
    `<meta name="theme-color" content="${project.color.light}" media="(prefers-color-scheme: light)">`,
    `<meta name="theme-color" content="${project.color.dark}" media="(prefers-color-scheme: dark)">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${project.name}">`,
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
