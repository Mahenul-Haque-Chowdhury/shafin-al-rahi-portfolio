"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const TRACK = 120;

/** Route progress (DESIGN.md 6.5): a square travelling a 120px line, plus a KM counter. Desktop pointer only. */
export function RouteProgress() {
  const show = useMediaQuery("(min-width: 768px) and (hover: hover) and (pointer: fine)");
  if (!show) return null;
  return <RouteProgressInner />;
}

function RouteProgressInner() {
  const root = useRef<HTMLDivElement>(null);
  const square = useRef<HTMLSpanElement>(null);
  const km = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const setX = gsap.quickSetter(square.current, "x", "px");
      let last = -1;
      const update = (p: number) => {
        setX(p * (TRACK - 6));
        const v = Math.round(p * 100);
        if (v !== last && km.current) {
          last = v;
          km.current.textContent = String(v).padStart(3, "0");
        }
      };
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => update(self.progress), onRefresh: (self) => update(self.progress) });
    },
    { scope: root },
  );

  // Two fixed layers: the line and counter blend (difference) so they read on any section; the
  // square sits in its own unblended layer so it stays true accent. A blend set on a child of
  // a fixed, z-indexed parent would only blend inside that parent, so it goes on the layer itself.
  const layer = "label pointer-events-none fixed bottom-6 left-gutter flex h-[18px] items-center";
  return (
    <div ref={root} data-ui="route-progress" aria-hidden="true">
      <div className={`${layer} gap-4 text-white mix-blend-difference`} style={{ zIndex: "var(--z-nav)" }}>
        <span className="block h-px bg-white/70" style={{ width: TRACK }} />
        <span className="tabular-nums">
          KM <span ref={km}>000</span>
        </span>
      </div>
      <div className={layer} style={{ zIndex: "var(--z-nav)", width: TRACK }}>
        <span ref={square} className="block size-1.5 bg-accent" />
      </div>
    </div>
  );
}
