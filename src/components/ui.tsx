import { motion } from "motion/react";
import type { ReactNode } from "react";
import styled, { useTheme } from "styled-components";

import { copy } from "../copy";
import { usePrefs } from "../store";
import { ease } from "../design/foundation";

export const useCopy = () => copy[usePrefs((s) => s.lang)];

export const usePick = () => {
  const theme = useTheme();
  return <T,>(forLight: T, forDark: T) => (theme.scheme === "dark" ? forDark : forLight);
};

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: ease }}
    >
      {children}
    </motion.div>
  );
}

export const Label = styled.h2`
  font: 500 13px ${(p) => p.theme.mono};
  color: ${(p) => p.theme.ink2};
  white-space: nowrap;
`;

export const Pill = styled.a`
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  background: ${(p) => p.theme.pill};
  color: ${(p) => p.theme.pillInk};
  font-weight: 600;
  font-size: 15px;
`;
