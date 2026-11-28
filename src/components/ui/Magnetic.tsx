"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { useFinePointer } from "@/hooks/useFinePointer";

type Props = { children: ReactNode; strength?: number; className?: string };

/**
 * Magnetic pull (DESIGN.md 6.3). Children may mark an inner label with [data-magnetic-label],
 * which travels 1.5x for depth. On touch it renders the children untouched.
 */
export function Magnetic({ children, strength = 0.35, className = "" }: Props) {
  const fine = useFinePointer();
  if (!fine) return <>{children}</>;
  return (
    <MagneticInner strength={strength} className={className}>
      {children}
    </MagneticInner>
  );
}

function MagneticInner({ children, strength = 0.35, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const inner = el.querySelector<HTMLElement>("[data-magnetic-label]");
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const targets = inner ? [el, inner] : [el];
        const q = (t: HTMLElement, prop: "x" | "y") => gsap.quickTo(t, prop, { duration: 0.6, ease: "power3.out" });
        type Q = ReturnType<typeof gsap.quickTo>;
        let quick: { x: Q; y: Q; ix: Q | null; iy: Q | null } | null = null;
        let active = false;

        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          // Measure from the untransformed centre so the pull does not feed back on itself.
          const tx = Number(gsap.getProperty(el, "x")) || 0;
          const ty = Number(gsap.getProperty(el, "y")) || 0;
          const cx = rect.left - tx + rect.width / 2;
          const cy = rect.top - ty + rect.height / 2;
          const dx = e.clientX - cx;
          const dy = e.clientY - cy;
          const radius = Math.max(rect.width, rect.height) / 2 + 60;

          if (Math.hypot(dx, dy) < radius) {
            if (!quick) {
              // Fresh quickTo tweens each time the pull starts (the elastic return kills the old ones).
              gsap.killTweensOf(targets);
              quick = { x: q(el, "x"), y: q(el, "y"), ix: inner ? q(inner, "x") : null, iy: inner ? q(inner, "y") : null };
            }
            active = true;
            quick.x(dx * strength);
            quick.y(dy * strength);
            quick.ix?.(dx * strength * 0.5);
            quick.iy?.(dy * strength * 0.5);
          } else if (active) {
            active = false;
            quick = null;
            gsap.to(targets, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.4)", overwrite: true });
          }
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} data-magnetic="" className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}
