"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useFinePointer } from "@/hooks/useFinePointer";

const RING = 96; // base element size; scaled down to the visual sizes below
const SCALE = { idle: 40 / RING, link: 64 / RING, label: 1 } as const;

/** Dot plus trailing ring (DESIGN.md 6.2). Only mounted for a fine, hovering pointer. */
export function Cursor() {
  const fine = useFinePointer();
  if (!fine) return null;
  return <CursorInner />;
}

function CursorInner() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const d = dot.current!;
      const r = ring.current!;
      const l = label.current!;
      const html = document.documentElement;
      html.classList.add("has-cursor");

      gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
      gsap.set(r, { scale: SCALE.idle });

      const dx = gsap.quickTo(d, "x", { duration: 0.15, ease: "power3.out" });
      const dy = gsap.quickTo(d, "y", { duration: 0.15, ease: "power3.out" });
      const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" });
      const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });

      let visible = false;
      let mode: "idle" | "link" | "label" | "text" = "idle";

      const show = (on: boolean) => {
        if (on === visible) return;
        visible = on;
        gsap.to([d, r], { autoAlpha: on && mode !== "text" ? 1 : 0, duration: 0.3, overwrite: "auto" });
      };

      const setMode = (next: typeof mode, text = "") => {
        if (next === mode && (next !== "label" || l.textContent === text)) return;
        mode = next;
        r.dataset.mode = next;
        l.textContent = text;
        const hideAll = next === "text";
        gsap.to(r, {
          scale: next === "label" ? SCALE.label : next === "link" ? SCALE.link : SCALE.idle,
          autoAlpha: hideAll || !visible ? 0 : 1,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(d, { autoAlpha: hideAll || !visible || next !== "idle" ? 0 : 1, duration: 0.25, overwrite: "auto" });
        gsap.to(l, { autoAlpha: next === "label" ? 1 : 0, duration: 0.25 });
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (!visible) {
          // First move: jump into place before fading in, so it never flashes at 0,0.
          gsap.set([d, r], { x: e.clientX, y: e.clientY });
          show(true);
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
      };

      const onOver = (e: PointerEvent) => {
        const t = e.target as Element | null;
        if (!t?.closest) return;
        if (t.closest("input, textarea, select, [contenteditable='true']")) return setMode("text");
        const labelled = t.closest<HTMLElement>("[data-cursor]");
        if (labelled) return setMode("label", labelled.dataset.cursor ?? "");
        if (t.closest("a, button, [role='button']")) return setMode("link");
        setMode("idle");
      };

      const onLeave = () => show(false);

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      html.addEventListener("pointerleave", onLeave);
      window.addEventListener("blur", onLeave);

      return () => {
        html.classList.remove("has-cursor");
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerover", onOver);
        html.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("blur", onLeave);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} data-ui="cursor" aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex: "var(--z-cursor)" }}>
      <div
        ref={ring}
        className="invisible absolute left-0 top-0 flex items-center justify-center rounded-full border-[2.4px] border-fg data-[mode=label]:border-accent data-[mode=label]:bg-accent"
        style={{ width: RING, height: RING }}
      >
        <span ref={label} className="invisible font-mono text-[11px] uppercase tracking-label text-accent-ink" />
      </div>
      <div ref={dot} className="invisible absolute left-0 top-0 size-2 rounded-full bg-white mix-blend-difference" />
    </div>
  );
}
