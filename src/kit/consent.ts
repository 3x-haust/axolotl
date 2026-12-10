import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Choice = "granted" | "denied";

type Consent = {
  choice: Choice | null;
  open: boolean;
  decide: (choice: Choice) => void;
  reopen: () => void;
  close: () => void;
};

export const useConsent = create<Consent>()(
  persist(
    (set) => ({
      choice: null,
      open: false,
      decide: (choice) => set({ choice, open: false }),
      reopen: () => set({ open: true }),
      close: () => set({ open: false }),
    }),
    { name: "axolotl-consent", partialize: (s) => ({ choice: s.choice }) },
  ),
);
