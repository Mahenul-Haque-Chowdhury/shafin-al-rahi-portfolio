"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";

type Props = { text: string; className?: string };

/** Mono label that decodes on first enter and re-scrambles on hover of its parent link (DESIGN.md 6.6). */
export function ScrambleLabel({ text, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const scramble = () =>
          gsap.to(el, { duration: 0.8, ease: "none", overwrite: true, scrambleText: { text, chars: "upperCase", speed: 0.6 } });

        ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => void scramble() });

        const host = el.closest("a, button") ?? el;
        const onEnter = contextSafe(() => void scramble());
        host.addEventListener("pointerenter", onEnter);
        return () => host.removeEventListener("pointerenter", onEnter);
      });
    },
    { scope: ref, dependencies: [text] },
  );

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}
