"use client";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** 1px rule that draws left to right on enter (scaleX 0 to 1). Reduced motion: static. */
export function DrawRule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(ref.current, {
          scaleX: 0,
          duration: 1.4,
          delay,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return <div ref={ref} aria-hidden="true" className={`h-px w-full origin-left bg-rule ${className}`} />;
}
