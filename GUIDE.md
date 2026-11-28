# GUIDE.md: Building "In Transit" with Claude Code

A step-by-step playbook: setup, 12 prompts, troubleshooting, and a final QA checklist.

---

## Part 1: Before you open Claude Code

1. **Branch.** `git checkout -b redesign/in-transit`. Every prompt ends with a commit so you can roll back any step.
2. **Drop the files in the repo root:** `CLAUDE.md`, `DESIGN.md`, `GUIDE.md`.
3. **Fonts.** Download these from fontshare.com and put the woff2 files in `/public/fonts/`:
   - Clash Display: Medium (500), Semibold (600)
   - Satoshi: Regular (400), Medium (500)
   - Geist Mono comes from npm (`geist`) or `next/font/google`, so no download is needed.
4. **Assets.** Put the highest resolution portrait you have in `/public/images/portrait.jpg` (at least 1600px tall). Ask Shafin for his CV and save it as `/public/cv.pdf`, or let the placeholder stand for now.
5. **Confirm with Shafin:** the high school dates (2004 to 2018 looks wrong), the Event Manager dates (2015 to 2020), and whether the personal Instagram stays.
6. **Pick the accent.** It defaults to `#FF4D00` (safety orange). For electric lime, change `--accent` to `#D4FF3A` in DESIGN.md before Prompt 1.
7. **Browser checks.** If you have the Playwright MCP or Claude in Chrome connected to Claude Code, Claude can screenshot its own work. Strongly recommended. Otherwise keep the dev server open and check after each prompt yourself.

## Part 2: How to run the prompts

- Start Claude Code in the repo: `claude`.
- For Prompts 1 to 8, switch to **plan mode** first (Shift+Tab until it shows plan mode), paste the prompt, review the plan, then approve it.
- After each prompt: open `localhost:3000`, check the acceptance criteria yourself, then commit (`git add -A && git commit -m "..."`).
- If something is off, reply with one specific fix ("the portrait clip wipe starts before the name finishes, delay it to start at 60% of the name animation"). Precise feedback beats "make it better".
- Run `/clear` between prompts if the context gets long. CLAUDE.md and DESIGN.md hold everything, so nothing is lost.
- Don't skip ahead. Each prompt builds on the previous engine.

---

## Part 3: The prompts

### Prompt 0: Audit (no code)

```
Read CLAUDE.md and DESIGN.md fully. Then audit the current codebase:
1. List every component, the sections, and where each piece of content lives.
2. Extract ALL site content (name, bio, tagline, highlight card texts, roles with dates, the six skills, education, email, phone, social URLs) into a proposed content/site.ts typed structure. Show it to me. Do not change any wording except the fixes DESIGN.md lists.
3. Report: Next.js version, styling approach (Tailwind or CSS Modules), current dependencies, and anything in the codebase that conflicts with DESIGN.md.
4. Give me your build plan mapped to Prompts 1 to 11 in GUIDE.md, and flag any risk.
Do not write code yet.
```
**Check:** the content extraction is complete and accurate. Fix anything wrong now, because everything else is built on it.

---

### Prompt 1: Design system and content layer

```
Implement DESIGN.md sections 3 and 7 (structure only, no motion yet):
1. Create content/site.ts from the audit, with types.
2. Set up the fonts with next/font/local (Clash Display, Satoshi) and Geist Mono, exposed as CSS variables.
3. Add all the tokens from DESIGN.md section 3 to globals.css, including the dark theme values and the film grain overlay.
4. Rebuild the page as static, unanimated sections in components/sections/: Hero, About, Highlights, Experience, Skills, Education, Contact, Footer. Use the exact layouts from DESIGN.md section 7, with the 12-column grid, manifest headers, rules, and correct ids and data-theme attributes. Use the curtain footer technique from 5.5.
5. Apply every content fix DESIGN.md lists (VEPHYR spelling, the bullet, the bio sentence, the Skills heading, social labels, TODO on education dates).
6. Get the static design looking excellent at 1440 and 390 BEFORE any motion: typography, spacing and hierarchy should already feel premium.
Acceptance: build passes, no horizontal scroll at 390, the hero name spans close to full width on both lines, every section matches the spec layout.
```

---

### Prompt 2: Motion engine

```
Implement DESIGN.md section 5 and 6.7 exactly:
1. lib/gsap.ts with all plugins registered once.
2. The SmoothScroll provider with Lenis synced to the GSAP ticker, wrapping the app in layout.tsx.
3. Hooks: usePrefersReducedMotion, useIsTouch, useDhakaTime (client only, no hydration mismatch).
4. Components: <Reveal> (5.3), <WordFill> (5.4), <ScrambleLabel> (6.6), plus a <DrawRule> that draws 1px rules from scaleX 0 to 1 on enter.
5. The theme engine (6.7): per-section ScrollTriggers tween --bg, --fg, --fg-muted and --rule on the root.
6. Apply Reveal to all section titles and manifest labels so we can see the engine working.
7. Write a small dev-only debug toggle: pressing "m" toggles ScrollTrigger markers.
Acceptance: smooth scroll feels weighted but not floaty, every title reveals with the mask rise, the page goes dark at Experience and back to paper at Education, no console errors, reduced motion gives native scroll and plain fades.
```

---

### Prompt 3: Interaction layer

```
Implement DESIGN.md sections 6.2 to 6.5:
1. A custom cursor (dot plus ring, quickTo, data-cursor labels, difference blend on the dot, hidden on touch).
2. A <Magnetic> wrapper with inner label depth and an elastic return. Apply it to every CTA and the menu button.
3. The nav: mix-blend-difference, hide on scroll down and show on scroll up, the live section indicator that scrambles on change, anchor links using lenis.scrollTo.
4. The full-screen menu with Framer Motion: an accent clip-path circle expanding from the MENU button, staggered display links with mono indexes, socials and Dhaka time, Escape to close, a focus trap, lenis.stop() while open.
5. Route progress (6.5) bottom left: the KM counter and the travelling square.
Acceptance: the cursor never lags noticeably behind or jitters, labels show on the right elements, the nav inverts correctly over both light and dark sections, the menu is fully keyboard operable, and none of this appears on a touch device.
```

---

### Prompt 4: Preloader and hero

```
Implement DESIGN.md 6.1 and 7.1 completely:
1. A preloader with the counter, SHAFIN chars, the scrambling LOADING MANIFEST, the curtain exit, the sessionStorage skip, the scroll lock, and a done signal.
2. The hero intro timeline exactly as specified, starting on the preloader done signal (or immediately on skip).
3. The useFitText hook so "SHAFIN" and "AL RAHI" each fill the width precisely, recalculated on resize (debounced) and after fonts load.
4. The scroll-scrubbed hero exit (lines drift apart, portrait parallax and scale, bottom row fades).
5. Portrait grayscale to color on hover, the pulsing availability dot, the scroll cue loop, the live Dhaka time in the manifest.
Acceptance: first load feels cinematic and lands in under 2.2s, a reload in the same tab skips the preloader, the hero has no layout jump when fonts load, and the scroll exit is smooth at 60fps (check the Performance panel if you can).
```

---

### Prompt 5: About and Highlights

```
Implement DESIGN.md 7.2 and 7.3:
1. About: the statement paragraph with the scrubbed word fill, key words turning accent once filled, the mono kicker, and stats only if real numbers exist in the content.
2. Highlights: the outline plus solid layered words, pinned for +=250%, one scrubbed timeline filling each word in turn with its description and 01/03 index, previous words dimming.
3. Mobile and reduced-motion variants through gsap.matchMedia as specified.
Acceptance: the word fill tracks the scroll exactly with no jumps, the pin starts and ends cleanly with no gap or overlap with the next section, nothing jumps when the pin releases, and on mobile there is no pin.
```

---

### Prompt 6: Experience (the signature section)

```
Implement DESIGN.md 7.4 completely. This is the most important section, so take your time and make it exceptional:
1. The route line SVG with a gentle S curve on desktop (straight on mobile), drawn with DrawSVG scrubbed across the section, and the accent vehicle square riding the drawing tip.
2. Stop nodes aligned to each row that activate when the line reaches them (calculate the offsets, recalculate on refresh).
3. Rows with the exact layout, line rises on enter, the GrayVally link.
4. The desktop hover: the accent row wipe, the text color flip, the role shift, and the floating monogram card following the cursor with lag and velocity-based rotation, scaling in and out.
5. Verify the dark theme switch lands exactly as this section enters.
Acceptance: the line drawing and the stop activations are perfectly in sync with scroll in both directions, the hover card never sticks after leaving the list, there's no flicker moving quickly between rows, and it works with keyboard focus (focus triggers the row highlight, not the floating card).
```

---

### Prompt 7: Skills and Education

```
Implement DESIGN.md 7.5 and 7.6:
1. Two opposite marquee rows with the seamless loop, the velocity-reactive timeScale and skew from Lenis, easing back, slowing on hover, and the accessible plain skill grid below (marquee aria-hidden).
2. Education: the table with the drawing rules, counting years, and the TODO on the high school dates.
3. Make sure the theme switches back to light exactly at Education.
Acceptance: the marquee has no visible seam or jump at loop points at any viewport width, flicking the scroll hard makes it surge and skew then settle smoothly, and reduced motion shows a static list.
```

---

### Prompt 8: Contact and the curtain footer

```
Implement DESIGN.md 7.7 and 7.8:
1. LET'S TALK in mega type with chars rising and the hover accent fill wipes, opening mailto.
2. Email copy to clipboard with the scrambled toast, the "open mail app" fallback, the phone link, social text links with the underline draw and arrow, and a magnetic Download CV.
3. The curtain footer with the parallax reveal, huge outline name that fills on hover, the info rows, and the magnetic back to top.
Acceptance: the curtain reveal is smooth with no gap or flash at the end of the page, the footer is fully visible and clickable at the bottom on both desktop and mobile (test the iOS toolbar with svh), and copy works (with a fallback if the Clipboard API is unavailable).
```

---

### Prompt 9: Responsive, reduced motion, accessibility

```
Do a full pass on DESIGN.md sections 8, 9 and 10:
1. Check every component at 390, 768, 1024 and 1440. Fix type sizes, spacing, overflow, and anything that wraps badly. Hero name lines must still fill the width on mobile.
2. Confirm every animated component uses gsap.matchMedia with the desktop, mobile and reduced-motion branches. Turn on reduced motion and walk the whole page.
3. Accessibility: landmarks, the skip link, focus-visible rings, keyboard path through the whole site including the menu, SplitText aria handling, contrast of muted text, alt text, aria-hidden duplicates.
4. Run an axe or Lighthouse accessibility check if you can, and fix everything.
Acceptance: no horizontal scroll at any width, a complete keyboard path, Lighthouse Accessibility 95+.
```

---

### Prompt 10: Performance and SEO

```
Do DESIGN.md sections 11 and 12:
1. Metadata, OG and Twitter tags, the next/og image in the site style, Person JSON-LD, sitemap, robots, canonical, and the icon.tsx monogram favicon.
2. Performance: portrait priority and sizes, the font preload check, removing leftover will-change, making sure no ScrollTrigger is created twice (test React StrictMode and hot reload), and bundle size of the motion libraries (run a build and report the route sizes).
3. Run Lighthouse mobile on the production build (npm run build && npm start) and fix until the budget is met. Report the scores.
4. Grep the entire repo for the em dash character and remove every one.
Acceptance: the budget in DESIGN.md 12 is met, or a clear report of what is blocking it.
```

---

### Prompt 11: Fresh-eyes review (run after /clear)

```
You are a senior creative developer reviewing this site before it's submitted to Awwwards. You did not build it. Read DESIGN.md, then review the whole codebase and the running site against it:
1. List every place the build deviates from the spec.
2. List motion quality issues: janky timing, easing that feels cheap, overlapping or competing animations, anything that feels templated rather than intentional, moments that need more drama or more restraint.
3. List bugs: resize behavior, fast scrolling up and down, reloading mid-page (ScrollTrigger restoration), back and forward navigation, tab switching, the 2K/4K ultrawide behavior.
4. Rank everything by impact and fix the top 10. Report what you changed and what's left.
```

---

### Prompt 12 (optional): WebGL portrait

```
Optional upgrade. Replace the hero portrait <img> with a React Three Fiber plane (lazy loaded with next/dynamic, ssr false, DOM image as the fallback and for reduced motion):
- A custom shader: subtle RGB split plus a wave distortion driven by Lenis scroll velocity, and a ripple from the mouse position on hover, grayscale to color mixed by a uniform on hover.
- Keep the plane exactly aligned with the DOM placeholder's bounding rect (sync on scroll and resize).
- Respect DPR (cap at 2) and pause rendering when the hero is offscreen.
Acceptance: no LCP regression (the DOM image stays the LCP element), 60fps on a mid-range laptop, an identical layout to the DOM version.
```

---

## Part 4: Troubleshooting (common GSAP and Next.js traps)

| Symptom | Cause and fix |
|---|---|
| Animations fire twice in dev | React StrictMode double mount. `useGSAP` reverts on unmount, so make sure no GSAP code lives in plain `useEffect`. |
| Pinned section has a gap or overlaps the next one | A pinned element inside a flex or grid parent, or created out of order. Pin a plain block wrapper, use `pinSpacing: true`, create triggers top to bottom, or set `refreshPriority`. |
| Triggers fire at the wrong scroll positions | Fonts or images loaded after the measurement. Call `ScrollTrigger.refresh()` after `document.fonts.ready` and the portrait `onLoad`. |
| Custom cursor stuck or offset | It's inside a parent with `transform`, `filter` or `will-change`, which breaks `position: fixed`. Mount it as a direct child of body. |
| Curtain footer flashes | `main` has no background, or the clip-path wrapper height doesn't match the fixed inner height. |
| `position: sticky` or pin broken | `overflow: hidden` on html, body or an ancestor. Use `overflow-x: clip` instead. |
| Hydration mismatch | Dhaka time or anything using `window` rendered on the server. Render it after mount only. |
| SplitText lines wrong after resize | Not using `autoSplit: true` with the animation returned from `onSplit`. |
| Lenis plus anchor links jump | Use `lenis.scrollTo(target)`, not native hash links, and use `anchors: true` in Lenis options if needed. |
| Mobile address bar makes things jump | Use `svh` and `ScrollTrigger.config({ ignoreMobileResize: true })`. |
| Marquee seam visible | The content isn't duplicated enough to cover 200% of the viewport width. Duplicate until it does. |
| Mix-blend nav looks wrong | A parent with a background or `isolation` set. The nav must sit directly over page content. |

---

## Part 5: Final QA checklist

**First impression**
- [ ] The preloader feels intentional and is under 2.2s. It's skipped on reload.
- [ ] The hero name fills the width on both lines at every viewport.
- [ ] The intro timeline has no dead pauses and no overlapping chaos.

**Scroll story**
- [ ] The About word fill tracks the scroll exactly.
- [ ] The Highlights pin enters and exits cleanly.
- [ ] The page goes dark at Experience and back to light at Education smoothly.
- [ ] The route line, vehicle and stops stay in sync both ways.
- [ ] The marquee surges with scroll velocity and settles.
- [ ] The curtain footer reveals with no flash.

**Interaction**
- [ ] The cursor labels are right everywhere and hidden on touch.
- [ ] Magnetic buttons return smoothly.
- [ ] The nav hides and shows, the indicator updates, and it inverts correctly.
- [ ] The menu opens and closes, Escape works, focus is trapped.
- [ ] Email copy works, with a toast.

**Robustness**
- [ ] Resizing the window mid-page: nothing breaks.
- [ ] Reloading mid-page: positions are correct.
- [ ] Fast scrolling up and down hard: no stuck states.
- [ ] Reduced motion: the whole site is usable and calm.
- [ ] Keyboard only: you can reach everything.
- [ ] Checked on a real iPhone and a mid-range Android, not just DevTools.

**Content and SEO**
- [ ] Dates confirmed with Shafin, the TODO removed.
- [ ] A real CV in `/public/cv.pdf`.
- [ ] The OG preview looks right (test by pasting the link in WhatsApp and LinkedIn Post Inspector).
- [ ] No em dashes anywhere in the repo.
- [ ] Lighthouse mobile: 90+ / 95+ / 95+ / 100.

**Ship**
- [ ] Production build deployed to a preview URL, tested, then promoted.
- [ ] Merge `redesign/in-transit` to main.
