"use client";
import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/** Dev only: "m" toggles ScrollTrigger markers (reload), and the trigger count is logged after mount. */
export function DevTools() {
  useEffect(() => {
    (window as Window & { __stCount?: () => number }).__stCount = () => ScrollTrigger.getAll().length;
    const id = window.setTimeout(() => {
      console.info(`[st] ScrollTrigger.getAll().length = ${ScrollTrigger.getAll().length}`);
    }, 1500);

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (e.key !== "m" || e.metaKey || e.ctrlKey || target?.closest("input, textarea, [contenteditable]")) return;
      try {
        const on = window.sessionStorage.getItem("st-markers") === "1";
        window.sessionStorage.setItem("st-markers", on ? "0" : "1");
      } catch {
        return;
      }
      window.location.reload();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
