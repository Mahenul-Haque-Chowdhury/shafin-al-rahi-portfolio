"use client";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Props = { items: readonly string[]; reverse?: boolean; duration?: number };

/**
 * Seamless marquee row (DESIGN.md 7.5): two identical copies, the track loops at xPercent -50.
 * Velocity reactions arrive in Prompt 7. Reduced motion: static, wrapping row.
 */
export function Marquee({ items, reverse = false, duration = 40 }: Props) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          track.current,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 },
        );
      });
    },
    { scope: track },
  );

  return (
    <div ref={track} className="flex w-max motion-reduce:w-auto motion-reduce:flex-wrap">
      {[0, 1].map((copy) => (
        <div key={copy} className={`flex shrink-0 items-center ${copy === 1 ? "motion-reduce:hidden" : "motion-reduce:flex-wrap"}`}>
          {items.map((item) => (
            <span key={`${copy}-${item}`} className="display flex items-center whitespace-nowrap text-h2">
              <span className="px-[0.3em]">{item}</span>
              <span className="text-[0.45em] text-accent">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
