"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Observer, useGSAP);
gsap.defaults({ ease: "expo.out", duration: 1.1 });
ScrollTrigger.config({ ignoreMobileResize: true });

// Dev-only markers toggle (see DevTools component). Read once at load.
if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
  try {
    if (window.sessionStorage.getItem("st-markers") === "1") ScrollTrigger.defaults({ markers: true });
  } catch {
    /* storage unavailable */
  }
}

/** Media queries shared by every animated component (DESIGN.md 8 and 9). */
export const MQ = {
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Observer, useGSAP };
