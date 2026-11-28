"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, MQ } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  type?: "lines" | "words" | "chars";
  delay?: number;
  className?: string;
  id?: string;
  children: ReactNode;
  immediate?: boolean;
};

/** Mask rise (DESIGN.md 5.3). Reduced motion: a plain 0.4s fade. */
export function Reveal({ as: Tag = "div", type = "lines", delay = 0, className, id, children, immediate = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const trigger = immediate ? undefined : { trigger: el, start: "top 85%", once: true };
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        SplitText.create(el, {
          type,
          mask: type,
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { autoAlpha: 1 });
            return gsap.from(self[type], {
              yPercent: 110,
              duration: 1.2,
              delay,
              stagger: type === "chars" ? 0.025 : type === "words" ? 0.04 : 0.08,
              scrollTrigger: trigger,
            });
          },
        });
      });

      mm.add(MQ.reduced, () => {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: "none", delay, scrollTrigger: trigger });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} style={{ visibility: "hidden" }}>
      {children}
    </Tag>
  );
}
