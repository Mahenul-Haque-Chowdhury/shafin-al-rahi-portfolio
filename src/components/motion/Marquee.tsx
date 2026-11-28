"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";

type Props = { items: readonly string[]; reverse?: boolean; duration?: number };

/**
 * Seamless marquee row (DESIGN.md 7.5): two identical copies, the track loops at xPercent -50.
 * Desktop: scroll velocity surges the speed (and flips it when scrolling up) and skews the
 * row, both easing back; hover slows it to 0.2. Mobile: fixed speed. Reduced motion: static.
 */
export function Marquee({ items, reverse = false, duration = 40 }: Props) {
  const row = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          track.current,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 },
        );
      });

      mm.add(MQ.desktop, () => {
        const loop = gsap.getTweensOf(track.current)[0];
        if (!loop) return;
        let base = 1;
        let settle: gsap.core.Tween | null = null;

        const relax = () => {
          settle?.kill();
          settle = gsap.to(loop, { timeScale: base, duration: 0.6, ease: "power2.out", delay: 0.1 });
          gsap.to(track.current, { skewX: 0, duration: 0.6, ease: "power2.out", delay: 0.1, overwrite: "auto" });
        };

        // ScrollTrigger velocity is px/s (Lenis-driven); /600 maps it to the spec's per-frame scale.
        ScrollTrigger.create({
          trigger: row.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            const dir = self.direction;
            settle?.kill();
            loop.timeScale(dir * (base + Math.min(Math.abs(v) / 600, 4)));
            gsap.to(track.current, { skewX: gsap.utils.clamp(-6, 6, -v / 300), duration: 0.2, overwrite: "auto" });
            relax();
          },
        });

        const el = row.current!;
        const slow = contextSafe!(() => {
          base = 0.2;
          relax();
        });
        const resume = contextSafe!(() => {
          base = 1;
          relax();
        });
        el.addEventListener("pointerenter", slow);
        el.addEventListener("pointerleave", resume);
        return () => {
          el.removeEventListener("pointerenter", slow);
          el.removeEventListener("pointerleave", resume);
        };
      });
    },
    { scope: row },
  );

  return (
    <div ref={row} data-marquee className="overflow-x-clip">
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
    </div>
  );
}
