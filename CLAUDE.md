# CLAUDE.md

Project: Portfolio redesign for Shafin Al Rahi (shafinar.space).
Goal: An award-level, motion-rich, editorial portfolio. Keep ALL existing content and sections. Design, motion and code quality change. Content changes only where DESIGN.md says so.

The full spec lives in `DESIGN.md`. Read it before every task and follow it exactly. If something in a prompt conflicts with DESIGN.md, ask before you build.

## Hard rules (never break these)

1. **Never use em dashes (the long dash character) anywhere.** Not in copy, code, comments, commit messages, alt text or metadata. Use commas, colons, periods or a plain hyphen instead. Before you finish any task, grep the repo for the em dash character and remove every one.
2. Animate only `transform`, `opacity`, `clip-path` and CSS color variables. Never animate width, height, top, left, margin or padding.
3. Every GSAP animation lives inside `useGSAP()` with a `scope` ref, so it is reverted on unmount. No raw `useEffect` GSAP code.
4. Import gsap and all plugins only from `@/lib/gsap`. Never register plugins anywhere else.
5. GSAP owns scroll-driven and timeline motion. Framer Motion is only for UI state (the mobile menu open and close). Never let both animate the same element.
6. Respect `prefers-reduced-motion: reduce` in every component (see DESIGN.md section 9).
7. Turn off the custom cursor, magnetic effects and hover-only reveals on touch devices (`(hover: none)` or `(pointer: coarse)`).
8. No layout shift: fonts go through `next/font/local` with preload, and images use `next/image` with explicit sizes.
9. TypeScript strict, zero `any`, zero ESLint errors. `npm run build` must pass at the end of every task.
10. No new dependencies beyond the list in DESIGN.md section 2 unless you ask first.

## Workflow for every task

1. Re-read the relevant DESIGN.md sections.
2. On anything bigger than a small fix, write a short plan before you code.
3. Build it.
4. Run `npm run build` and fix every error and warning.
5. If you have a browser or screenshot tool, check at 1440x900 and 390x844 and compare against the acceptance criteria in the prompt. If you don't, say exactly what I need to check by hand.
6. End with: what you built, the acceptance criteria you met, and anything you were unsure about.

## Code conventions

- Components live in `components/` grouped as `components/motion/`, `components/ui/` and `components/sections/`.
- Each section is one file exporting a component with `id` and `data-theme` on its root `<section>`.
- Shared hooks go in `hooks/`. GSAP setup goes in `lib/gsap.ts`. Tokens go in `app/globals.css`.
- Content (roles, skills, education, socials) goes in `content/site.ts` as typed data, not hardcoded in JSX.
- Use CSS Modules or Tailwind, whichever the project already uses. Don't mix the two.
