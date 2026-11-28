"use client";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Theme = "light" | "dark";

const THEMES: Record<Theme, Record<string, string>> = {
  light: { "--bg": "#f2f0eb", "--fg": "#0e0e0e", "--fg-muted": "#66635d", "--rule": "rgba(14, 14, 14, 0.14)" },
  dark: { "--bg": "#0e0e0e", "--fg": "#f2f0eb", "--fg-muted": "#8f8c85", "--rule": "rgba(242, 240, 235, 0.14)" },
};

/**
 * Section colour transitions (DESIGN.md 6.7). One trigger per [data-theme] block tweens the
 * live colour variables on <html>. The footer is excluded: it carries its own local dark
 * variables (.theme-dark) so it is dark from the first pixel of the curtain reveal.
 * Reduced motion switches instantly.
 */
export function ThemeEngine() {
  useGSAP(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current: Theme | null = null;

    const apply = (theme: Theme) => {
      if (theme === current) return;
      current = theme;
      root.dataset.activeTheme = theme;
      gsap.to(root, { ...THEMES[theme], duration: reduced ? 0 : 0.8, ease: "power2.inOut", overwrite: true });
    };

    gsap.utils.toArray<HTMLElement>("main [data-theme]").forEach((section) => {
      const theme = (section.dataset.theme as Theme) ?? "light";
      ScrollTrigger.create({
        trigger: section,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && apply(theme),
      });
    });
  });

  return null;
}
