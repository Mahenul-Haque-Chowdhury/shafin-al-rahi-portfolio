"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, MQ } from "@/lib/gsap";

type Props = { as?: ElementType; className?: string; children: ReactNode };

/** Scrubbed word fill (DESIGN.md 5.4). Reduced motion: text is fully filled, no scrub. */
export function WordFill({ as: Tag = "p", className, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        SplitText.create(el, {
          type: "words",
          autoSplit: true,
          onSplit(self) {
            const words = self.words as HTMLElement[];
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: true },
            });
            tl.fromTo(words, { opacity: 0.15 }, { opacity: 1, duration: 0.5, stagger: 0.1 }, 0);
            // Key words ([data-accent]) start in the text colour and turn accent as they fill.
            const fg = getComputedStyle(el).color;
            words.forEach((w, i) => {
              if (w.closest("[data-accent]")) tl.fromTo(w, { color: fg }, { color: "var(--accent)", duration: 0.3 }, i * 0.1 + 0.4);
            });
            return tl;
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
