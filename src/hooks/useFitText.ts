"use client";
import { useEffect, type RefObject } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Scales each target's font-size so its text spans its container's content width exactly.
 * Targets must be inline-block (shrink to the text). Runs on mount, after fonts load and on
 * a debounced resize. The server-rendered vw sizes are close, so the correction is tiny.
 */
export function useFitText(container: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    let raf = 0;
    let timer = 0;

    const fit = () => {
      root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        const parent = el.parentElement;
        if (!parent) return;
        const cs = getComputedStyle(parent);
        const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const current = parseFloat(getComputedStyle(el).fontSize);
        const width = el.getBoundingClientRect().width;
        if (!width || !available) return;
        // Transforms (scroll drift) do not change layout width, so this is safe mid-scroll.
        const next = (current * available) / width;
        if (Math.abs(next - current) > 0.25) el.style.fontSize = `${next}px`;
      });
      ScrollTrigger.refresh();
    };

    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(fit);
      }, 120);
    };

    fit();
    document.fonts.ready.then(fit);
    const ro = new ResizeObserver(schedule);
    ro.observe(root);
    return () => {
      ro.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [container, selector]);
}
