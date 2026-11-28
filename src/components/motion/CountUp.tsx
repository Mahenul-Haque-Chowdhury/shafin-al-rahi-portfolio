"use client";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Props = { value: number; from?: number; pad?: number; className?: string };

/** Number that counts up once on enter. Renders the final value on the server and under reduced motion. */
export function CountUp({ value, from = 0, pad = 2, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (n: number) => String(Math.round(n)).padStart(pad, "0");

  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const proxy = { v: from };
        el.textContent = fmt(from);
        gsap.to(proxy, {
          v: value,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = fmt(proxy.v);
          },
        });
        return () => {
          el.textContent = fmt(value);
        };
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {fmt(value)}
    </span>
  );
}
