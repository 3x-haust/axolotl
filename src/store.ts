import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Mode = "system" | "light" | "dark";
export type Lang = "ko" | "en";

type Prefs = {
  mode: Mode;
  lang: Lang;
  cycleMode: () => void;
  setLang: (lang: Lang) => void;
};

const next: Record<Mode, Mode> = { system: "light", light: "dark", dark: "system" };

const asked = typeof location === "undefined" ? null : new URLSearchParams(location.search).get("lang");
const linked: Lang | null = asked === "ko" || asked === "en" ? asked : null;

export const usePrefs = create<Prefs>()(
  persist(
    (set) => ({
      mode: "system",
      lang: linked ?? (typeof navigator === "undefined" || navigator.language.startsWith("ko") ? "ko" : "en"),
      cycleMode: () => set((s) => ({ mode: next[s.mode] })),
      setLang: (lang) => set({ lang }),
    }),
    {
      name: "axolotl-prefs",
      merge: (stored, current) => ({ ...current, ...(stored as Partial<Prefs>), ...(linked ? { lang: linked } : {}) }),
    },
  ),
);
