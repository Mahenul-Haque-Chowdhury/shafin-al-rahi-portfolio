# DESIGN.md: "In Transit"

The single source of truth for the Shafin Al Rahi portfolio redesign.

## 1. Concept

Shafin works in logistics, freight dispatch, events and brand management. The site should feel like **an editorial magazine spread that moves like freight**: oversized type, strict grid, generous whitespace, and motion built on routes, lines, stops and momentum.

Three principles:
- **Type is the hero.** Huge, tight, confident. Images are supporting actors.
- **Everything travels.** Elements enter along a path, from a mask, or along a line. Nothing just appears or pops.
- **Calm, then dramatic.** Most of the page is quiet. A few moments go big: preloader, hero, highlights, experience, the LET'S TALK finale.

Reference feel: Awwwards Site of the Day personal portfolios, Swiss editorial layouts, freight manifests and shipping labels (mono labels, codes, counters).

## 2. Stack

| Concern | Package |
|---|---|
| Framework | Next.js (App Router, keep the current version) |
| Timeline and scroll motion | `gsap` (3.13 or newer: every plugin is free and included) |
| React integration | `@gsap/react` (`useGSAP`) |
| Plugins | ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Observer |
| Smooth scroll | `lenis` (with `lenis/react`) |
| UI state animation | `framer-motion` (mobile menu only) |
| Optional WebGL (Prompt 12) | `@react-three/fiber`, `@react-three/drei`, `three` |

## 3. Design tokens

```css
:root {
  /* color */
  --paper: #F2F0EB;
  --ink: #0E0E0E;
  --muted: #8A8780;
  --line: rgba(14, 14, 14, 0.14);
  --accent: #FF4D00;        /* safety orange. Alternative: #D4FF3A electric lime */
  --accent-ink: #0E0E0E;    /* text on accent */

  /* live theme vars (tweened by the theme engine, section 6.7) */
  --bg: var(--paper);
  --fg: var(--ink);
  --fg-muted: var(--muted);
  --rule: var(--line);

  /* type scale (fluid) */
  --fs-hero: clamp(4.5rem, 17.5vw, 22rem);
  --fs-mega: clamp(4rem, 18vw, 20rem);     /* LET'S TALK */
  --fs-h1: clamp(3rem, 9vw, 11rem);         /* section titles */
  --fs-h2: clamp(2rem, 5.5vw, 6.5rem);      /* role titles, highlights */
  --fs-statement: clamp(1.75rem, 3.6vw, 4rem);
  --fs-body: clamp(1rem, 1.1vw, 1.25rem);
  --fs-label: 0.75rem;                       /* mono labels, uppercase */

  --tracking-display: -0.045em;
  --tracking-label: 0.08em;
  --leading-display: 0.86;

  /* spacing */
  --gutter: clamp(1rem, 2.5vw, 2.5rem);
  --section-y: clamp(6rem, 16vw, 14rem);
  --radius-pill: 999px;

  /* motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);   /* expo.out */
  --ease-io: cubic-bezier(0.83, 0, 0.17, 1);   /* expo.inOut */

  /* layers */
  --z-grain: 90; --z-cursor: 100; --z-nav: 80; --z-menu: 85; --z-preloader: 110;
}
```

Dark theme values (used by sections with `data-theme="dark"`): bg `--ink`, fg `--paper`, muted `#6F6C66`, rule `rgba(242, 240, 235, 0.14)`.

### Fonts (self-hosted in `/public/fonts`, loaded with `next/font/local`)
- **Display:** Clash Display (Semibold 600, Medium 500). Uppercase, `--tracking-display`, `--leading-display`.
- **Body:** Satoshi (Regular 400, Medium 500).
- **Mono:** Geist Mono (Regular 400) from `next/font/google` or the `geist` package. Used for every label, date, index, counter and code. Uppercase, `--tracking-label`.

### Grid
- 12 columns, `--gutter` gaps, max width none (full bleed), side padding `--gutter`.
- 1px `--rule` lines divide sections and table rows. Each section opens with a **manifest header**: a mono row like `(02)  ABOUT  ·  DHAKA, BD  ·  23.81°N 90.41°E` with a rule under it.

### Texture
- Film grain: fixed full-screen pseudo-element with an SVG `feTurbulence` noise, `opacity: 0.06`, `pointer-events: none`, `mix-blend-mode: multiply` (switch to `screen` on dark sections, or just lower the opacity).

## 4. Motion language

| Token | Value |
|---|---|
| Default ease | `expo.out` |
| Section transitions and curtains | `expo.inOut` |
| Hover | `power3.out`, 0.4 to 0.6s |
| Reveal duration | 1.1 to 1.4s |
| Stagger: chars / words / lines | 0.025 / 0.04 / 0.08 |
| Reveal trigger | `start: "top 85%"`, `once: true` |
| Scrub | `scrub: 1` for smoothing, `scrub: true` for precise fills |

Entry vocabulary (use only these):
1. **Mask rise:** text lines or chars slide from `yPercent: 110` inside an `overflow: hidden` mask.
2. **Clip wipe:** `clip-path: inset(...)` opening from one edge.
3. **Draw:** SVG strokes drawn with DrawSVG.
4. **Fill:** outline text filling solid with a clip wipe, or opacity 0.15 to 1 scrubbed per word.
5. **Scramble:** mono labels decoding with ScrambleText on enter and on hover.

## 5. Core engine code (use these exact patterns)

### 5.1 `lib/gsap.ts`
```ts
"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Observer } from "gsap/Observer";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Observer, useGSAP);
gsap.defaults({ ease: "expo.out", duration: 1.1 });

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Observer, useGSAP };
```

### 5.2 Smooth scroll provider
```tsx
"use client";
import "lenis/dist/lenis.css";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = lenisRef.current?.lenis;
    const update = (time: number) => lenis?.raf(time * 1000);
    lenis?.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(update);
      lenis?.off("scroll", ScrollTrigger.update);
    };
  }, [reduced]);

  if (reduced) return <>{children}</>;
  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, wheelMultiplier: 1 }}>
      {children}
    </ReactLenis>
  );
}
```
Expose Lenis through `useLenis()` from `lenis/react` for anchor scrolling: `lenis.scrollTo("#experience", { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })`.

### 5.3 `<Reveal>` (mask rise)
```tsx
"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

type Props = { as?: ElementType; type?: "lines" | "words" | "chars"; delay?: number; className?: string; children: ReactNode; immediate?: boolean };

export function Reveal({ as: Tag = "div", type = "lines", delay = 0, className, children, immediate = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }
    SplitText.create(el, {
      type,
      mask: type,
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { autoAlpha: 1 });
        const targets = self[type];
        return gsap.from(targets, {
          yPercent: 110,
          duration: 1.2,
          delay,
          stagger: type === "chars" ? 0.025 : type === "words" ? 0.04 : 0.08,
          scrollTrigger: immediate ? undefined : { trigger: el, start: "top 85%", once: true },
        });
      },
    });
  }, { scope: ref });
  return <Tag ref={ref} className={className} style={{ visibility: "hidden" }}>{children}</Tag>;
}
```

### 5.4 Word fill (scrubbed)
```ts
SplitText.create(el, {
  type: "words",
  autoSplit: true,
  onSplit(self) {
    return gsap.fromTo(self.words, { opacity: 0.15 }, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: true },
    });
  },
});
```

### 5.5 Curtain footer (clip-path technique)
```tsx
<div className="footerClip" style={{ position: "relative", height: "100svh", clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
  <div style={{ position: "fixed", bottom: 0, left: 0, width: "100%", height: "100svh" }}>
    <Footer />
  </div>
</div>
```
`main` sits above with `position: relative; z-index: 1; background: var(--bg)`.

### 5.6 Hooks to create
- `usePrefersReducedMotion()`
- `useIsTouch()`: `(hover: none), (pointer: coarse)`
- `useDhakaTime()`: `Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit" })`, ticking every second, rendered only on the client (avoid a hydration mismatch).

## 6. Global systems

### 6.1 Preloader
- Full-screen `--ink` layer with `--z-preloader`.
- Center: "SHAFIN" chars rise one by one (stagger 0.05).
- Bottom right: mono counter `000` to `100` (a proxy object tweened, `Math.round`, zero padded).
- Bottom left: mono `LOADING MANIFEST` scrambling.
- Exit: the counter hits 100, the chars rise out (`yPercent: -110`), and the layer wipes up with `clip-path: inset(0 0 100% 0)`, `expo.inOut` 1.1s.
- Total under 2.2s. Skipped when `sessionStorage.getItem("seen")` is set.
- Dispatches a `preloader:done` event (or uses a context) so the hero intro starts at the right moment. On skip, the hero intro starts immediately.
- `document.documentElement.classList.add("is-loading")` locks scroll (and `lenis.stop()`) until done.

### 6.2 Custom cursor
- An 8px `--fg` dot following with `gsap.quickTo(x/y, { duration: 0.15 })`, plus an outer 40px ring at `duration: 0.5` for trailing lag.
- Over `[data-cursor]`: the ring scales to 96px, fills `--accent`, and shows the attribute text (`VIEW`, `EMAIL`, `COPY`, `TOP`, `MENU`) in mono 11px.
- Over links and buttons with no data attribute: the ring scales to 64px, the dot hides.
- `mix-blend-mode: difference` on the dot only. The ring with a label uses a normal blend so the label stays readable.
- Mounted at the root, outside any transformed parent. Hidden on touch.

### 6.3 Magnetic
- `<Magnetic strength={0.35}>` wrapper. On mousemove inside a radius of element size + 60px, move toward the cursor with `quickTo`. On leave: `elastic.out(1, 0.4)` back to 0. The inner label moves 1.5x for depth.

### 6.4 Navigation
- Fixed top bar, `mix-blend-mode: difference`, text `#fff` (inverts over any background).
- Left: `SHAFIN AL RAHI` mono. Center: section indicator `02 / EXPERIENCE` that scrambles to the new value when the active section changes (ScrollTrigger per section, `start: "top 50%"`, `end: "bottom 50%"`). Right: `MENU` button.
- Hides on scroll down past 100vh (`yPercent: -100`) and shows on any scroll up. Uses `ScrollTrigger.create({ onUpdate: self => self.direction })`.
- Full-screen menu (Framer Motion): `--accent` background expanding as a `clip-path: circle()` from the MENU button. Links in `--fs-h1` display type with staggered rise, index numbers in mono, socials and Dhaka time at the bottom. Escape closes it, focus is trapped, body scroll stops (`lenis.stop()`).

### 6.5 Route progress
- Bottom left, fixed: a 120px horizontal 1px line with a small accent square that travels along it as page progress, plus mono `KM 042` (progress 0 to 100 padded). A logistics nod. Hidden on mobile.

### 6.6 Scramble labels
- `<ScrambleLabel>`: mono text that decodes on first enter (`scrambleText: { text, chars: "upperCase", speed: 0.6 }`) and re-scrambles on hover of its parent link.

### 6.7 Theme engine (section color transitions)
- Every section root has `data-theme="light" | "dark"`.
- One ScrollTrigger per section (`start: "top 50%"`, `end: "bottom 50%"`) with `onToggle` tweening `--bg`, `--fg`, `--fg-muted` and `--rule` on `document.documentElement` (duration 0.8, `power2.inOut`).
- Sequence: Hero light, About light, Highlights light, **Experience dark**, **Skills dark**, Education light, Contact light, Footer dark.
- Result: the whole page smoothly shifts to black as you enter Experience and back to paper at Education.

## 7. Sections

Section IDs: `hero`, `about`, `highlights`, `experience`, `skills`, `education`, `contact`. The nav anchors map 1:1 (`About` goes to `#about`, `Experience` to `#experience`, `Skills` to `#skills`, `Contact` to `#contact`).

### 7.1 Hero (`#hero`, light)
**Layout**
- Top row (below the nav): mono manifest `(01) PORTFOLIO 2026 · DHAKA 23.81°N 90.41°E · [live Dhaka time]`.
- "SHAFIN" on line 1, left aligned. "AL RAHI" on line 2, right aligned. Both `--fs-hero`, tuned so each line spans close to the full width (write a `useFitText` hook that scales font size to the container width, or tune the vw value by hand per line).
- The portrait sits between or overlapping the two lines, offset right (about 28vw wide, aspect 4:5), with `object-fit: cover` and a grayscale filter that eases to color on hover.
- Bottom row: tagline "Strategic Logistics & Brand Management" (display, `--fs-h2` small), a short bio (body), the availability pill (pulsing green dot plus "Open for Business Opportunities"), and CTAs "Let's Talk" (accent, magnetic, `data-cursor="EMAIL"`) and "See My Journey" (outline, magnetic) scrolling to `#experience`.
- Scroll cue: mono `SCROLL` with a 40px vertical line looping a draw animation.

**Intro timeline (after the preloader)**
1. Name chars rise (stagger 0.03, 1.4s).
2. The portrait wipes up with `clip-path: inset(100% 0 0 0)` to `inset(0)`, inner image scaling 1.3 to 1 (1.6s, overlapping at "-=1.0").
3. Manifest, tagline, bio and pill rise as lines (stagger 0.08).
4. The CTAs fade up from y 20.

**Scroll (scrubbed, `start: "top top"`, `end: "bottom top"`, scrub 1)**
- Line 1 `xPercent: -12`, line 2 `xPercent: 12`.
- Portrait `yPercent: -15`, inner image `scale: 1.15`.
- Bottom row `opacity: 0`, y -40.

### 7.2 About (`#about`, light)
- Manifest `(02) ABOUT`.
- The bio rewritten as one statement paragraph in `--fs-statement` display (sentence case, not uppercase), spanning columns 2 to 11.
- Copy fixes: "Hello, I am Shafin" stays as a small mono kicker above it. "Studied BBA from ULAB, Dhaka" becomes "Currently pursuing a BBA at ULAB, Dhaka". Keep the rest of his bio meaning intact.
- Motion: the word fill (5.4). Accent-color the key words (logistics, events, brand) once they fill.
- Right side, small: three mono stats that count up on enter, using existing facts only (for example years in events, roles held, the year his current role started). Do not invent numbers. If none exist in the content, skip the stats.

### 7.3 Highlights (`#highlights`, light, pinned)
- The three existing cards (Logistics, Management, Business) become three giant stacked words in `--fs-h1`, outlined (`-webkit-text-stroke: 1.5px var(--fg)`, transparent fill), with a solid duplicate layered on top clipped to `inset(0 100% 0 0)`.
- Pin the section for `+=250%`. One scrubbed timeline: word 1's solid layer wipes to `inset(0 0% 0 0)`, its description (existing card text) rises in on the right with an index `01/03`, then word 2, then word 3. The previous word dims to 0.25 opacity as the next fills.
- Mobile: no pin. Each word fills as it enters view, with the description below it.

### 7.4 Experience (`#experience`, DARK)
- Manifest `(04) EXPERIENCE · 4 STOPS`. Title "THE ROUTE" or "PROFESSIONAL HISTORY" in `--fs-h1` with a mask rise.
- **Route line:** an SVG on the left gutter running the full height of the list. The path has a gentle S curve (or is straight on mobile), drawn with `drawSVG: "0% 0%"` to `"0% 100%"` scrubbed across the section. A small accent "vehicle" square travels at the drawing tip (use `MotionPath` only if it's needed. Otherwise position it with the progress value).
- **Stops:** each role has a node (a 14px ring) on the line, aligned to its row. It scales from 0 to 1 and fills accent when the draw progress reaches it (calculate each row's offset relative to the list, compare with `self.progress`).
- **Rows** (reverse chronological, existing data):
  1. Head of Marketing, GrayVally Software Solutions, Present (link to the GrayVally site)
  2. Owner, VEPHYR (luxury clothing), Present
  3. Freight Dispatcher, Auto Transport LLC, 2023 to 2024
  4. Event Manager, Shahajjer Dakpion, 2015 to 2020
- Row layout: mono index `01`, role in `--fs-h2` display, company in mono uppercase, years right aligned in mono, a 1px rule beneath. Lines rise on enter.
- **Hover (desktop):** an accent background wipes up from the bottom of the row (`clip-path: inset(100% 0 0 0)` to `inset(0)`), the text flips to `--accent-ink`, and the role shifts x 24px. A floating **monogram card** (240x300, accent or paper, the company initial in huge display type, company name in mono) follows the cursor with a `quickTo` lag and rotates slightly with horizontal velocity (clamped to ±8deg). It scales in on enter and out on leave. The cursor reads `VIEW` on rows that have a link.
- Fix the existing "Vephyr•" bullet and use the "VEPHYR" spelling consistently.

### 7.5 Skills (`#skills`, DARK)
- Rename the "Competencies" heading to "Skills" (matches the nav).
- Two marquee rows of the six existing skill tags in `--fs-h2` display, separated by an accent `✦`. Row 1 moves left, row 2 moves right.
- Implement as duplicated content with `xPercent: -50` repeating (`ease: "none"`, `repeat: -1`).
- Velocity: on each `lenis` scroll event, set `timeScale` to `1 + Math.min(Math.abs(velocity) / 10, 4)` multiplied by scroll direction, and `skewX` to the clamped velocity (±6deg). Both ease back to 1 and 0 with `gsap.to(..., { duration: 0.6 })`.
- Hovering a row slows it to `timeScale: 0.2`.
- Below: a small mono grid listing the same six skills plainly, for scanning and accessibility (the marquee gets `aria-hidden="true"`).

### 7.6 Education (`#education`, light)
- Manifest `(06) EDUCATION`.
- A two-row table with full-width rules: degree in display `--fs-h2`, institution in mono, years right aligned with the numbers counting up from 2000 on enter.
  - BBA, University of Liberal Arts Bangladesh (ULAB), 2021 to Present
  - High School Diploma, keep the existing data but **flag the 2004 to 2018 range with a `// TODO: confirm dates with Shafin` comment**. Don't change it silently.
- Rules draw left to right (`scaleX: 0` to 1, `transform-origin: left`) on enter.

### 7.7 Contact (`#contact`, light)
- Manifest `(07) CONTACT · AVAILABLE NOW`.
- "LET'S" and "TALK" on two lines in `--fs-mega`, chars rising on enter. Each line has an accent fill layer wiping left to right on hover (desktop), with the cursor reading `EMAIL`. Clicking opens mailto.
- Below: the email in `--fs-h2`. Clicking copies it to the clipboard, a mono toast shows "COPIED TO CLIPBOARD" in a scramble, and the cursor label reads `COPY`. Provide a small "or open mail app" link next to it.
- Phone as a `tel:` link.
- Socials as text links "LinkedIn", "Facebook", "Instagram" with a 1px underline drawing on hover (`scaleX`) and a ↗ arrow sliding in. No raw URLs.
- A "Download CV" button (magnetic) linking to `/cv.pdf` (a placeholder file, and say so in the summary).

### 7.8 Footer (curtain, dark)
- Uses the curtain technique (5.5). Height 100svh desktop, 70svh mobile.
- Huge outline "SHAFIN AL RAHI" filling the bottom edge (a stroke that fills on hover), mono info rows: `© 2026`, `DHAKA, BANGLADESH`, live time, the nav links again, and a "Back to top" magnetic button (`lenis.scrollTo(0, { duration: 2 })`, cursor `TOP`).
- As it reveals, the footer content moves from `yPercent: -30` to 0 (scrubbed parallax) for depth.

## 8. Responsive

- Breakpoints: `sm 390`, `md 768`, `lg 1024`, `xl 1440`. Design desktop first, then verify at each.
- Use `gsap.matchMedia()` in every animated component: `(min-width: 768px) and (prefers-reduced-motion: no-preference)` for full motion, and `(max-width: 767px) and (prefers-reduced-motion: no-preference)` for light motion.
- Mobile: no pinning, no cursor, no magnetic, no hover cards, no route progress. Marquee speed fixed. The route line is straight. Hero portrait goes full width between the name lines. Make sure nothing scrolls horizontally (`overflow-x: clip` on the wrapper, never `overflow: hidden` on body, which breaks sticky and pin).
- Use `svh`/`dvh` units for full-height sections to avoid the iOS toolbar jump.
- Set `ScrollTrigger.config({ ignoreMobileResize: true })`.

## 9. Reduced motion

When `prefers-reduced-motion: reduce`:
- No Lenis (native scroll), no pinning, no scrub, no marquee motion (static wrapped list), no preloader (go straight to content), no parallax.
- Keep: simple opacity fades at 0.4s, hover color changes, theme color switches (instant).

## 10. Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`.
- SplitText output must not break screen readers: put `aria-label` with the full text on split elements, or rely on SplitText's built-in aria handling (`aria: "auto"`), and check it.
- Every interactive element is keyboard reachable with a visible `:focus-visible` ring in `--accent`.
- Duplicate marquee content gets `aria-hidden="true"`.
- Color contrast: `--muted` on `--paper` must pass 4.5:1 for body text. If it doesn't, darken it for body use.
- Portrait alt: "Portrait of Mohammad Shafin Al Rahi".
- Add a skip link "Skip to content".

## 11. SEO and metadata

- Title: `Shafin Al Rahi | Logistics & Brand Management`
- Description: `Shafin Al Rahi, Dhaka-based logistics, freight dispatch, events and brand management professional. Open to business opportunities.`
- Open Graph and Twitter card tags, with a 1200x630 og image generated with `next/og` (`app/opengraph-image.tsx`) in the site style: paper background, name in display type, accent rule, mono tagline.
- Person JSON-LD: name, jobTitle, address (Dhaka, BD), alumniOf ULAB, worksFor GrayVally Software Solutions, sameAs (LinkedIn, Facebook, Instagram URLs from the existing content).
- `app/sitemap.ts`, `app/robots.ts`, canonical URL `https://shafinar.space`.
- Favicon: an "S" monogram in display type on accent (`app/icon.tsx`).

## 12. Performance budget

- Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100.
- LCP under 2.5s. The preloader must not block LCP badly: render the hero markup from the server, and only keep the preloader overlay on top.
- CLS under 0.05. Total JS added by motion libraries under about 90kb gzipped (excluding the optional WebGL).
- Portrait: `next/image` with `priority`, AVIF/WebP, correct `sizes`.
- `will-change: transform` only during an active animation, never left on permanently.
- Never create ScrollTriggers inside loops on every render. Create them once per mount through `useGSAP`.
