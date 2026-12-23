# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the terminal/neon-green look with an "API response" + bento-grid design that has no dead space and works from 390px to 1440px.

**Architecture:** Pure CSS/markup change in the existing Astro components. Design tokens live in `src/styles/global.css`; components keep their scoped styles. Content, i18n keys and data files stay as they are (only new UI strings added).

**Tech Stack:** Astro 7, plain CSS, Google Fonts (Space Grotesk, Inter, JetBrains Mono). No new npm dependencies.

**Spec:** `docs/superpowers/specs/2026-12-22-portfolio-redesign-design.md`

## Global Constraints

- Dark bg `#0B0D17`; accent gradient violet `#8B5CF6` → cyan `#22D3EE`; CTA coral `#FF7A59`. Light mode keeps the same accents on `#F7F7FB`.
- Headings Space Grotesk, body Inter, labels JetBrains Mono.
- Section labels in endpoint style: `GET /about`, `GET /projects`, `GET /experience`, `POST /contact`.
- Section vertical padding at most `clamp(3rem, 6vw, 4.5rem)`.
- Respect `prefers-reduced-motion`; both EN and ID pages; user rule: never commit or push (skip commit steps).

## Review Focus

- Long ID strings (e.g. Indonesian bullets, "Tahap pengembangan") must wrap, not overflow, at 390px.
- Light theme: gradient text and coral buttons must keep readable contrast.
- Project filter hides cards: the featured (wide) card must not leave a hole in the grid when filtered out.
- Project with a real `cover` image must still render inside the new card layout.
- Case study with 0 metrics or 0 highlights must not leave empty boxes.

Verification for every task: `npm run build` ends with "15 page(s) built", then headless Chrome screenshots (`--force-prefers-reduced-motion`) of `/en/` and `/id/` at 1280px and 390px, in dark and light, checked by eye.

---

### Task 1: Design tokens, fonts, spacing

**Files:** Modify `src/styles/global.css`, `src/layouts/Base.astro`

**Produces:** CSS vars `--bg --surface --surface-2 --border --text --muted --violet --cyan --coral --grad` (linear-gradient violet→cyan), utility `.grad-text`, `.section` padding per constraints, `.section-label` styled as method badge + path (`<span class="method">GET</span> /projects`), `.btn-primary` coral, dot-pattern background replacing the line grid, `--font-display`.

- [ ] Replace tokens and add Google Fonts `<link>` (preconnect + css2 for the three families) in `Base.astro`.
- [ ] Build and screenshot; old components still render with new colors.

### Task 2: Bento hero (merges Hero + About)

**Files:** Modify `src/components/Hero.astro`, `src/pages/[lang]/index.astro` (drop `<About>`), delete use of `About.astro`; add UI keys `hero.response`, `bento.location`, `bento.stack` to `src/i18n/ui.ts` (EN+ID).

**Interfaces:** Hero props unchanged (`lang`, `projectSlugs`, `projectCount`).

- [ ] Grid (desktop 12 cols): intro tile (name, gradient role, tagline, CTAs) 7 cols; API card tile 5 cols showing `GET /api/rinaldi  200 OK` and a JSON body built from `profile` (name, role, experience years, location, stack top 5, available: true), syntax-colored; about tile (both `profile.about` paragraphs) 7 cols; stats tiles (years, systems, focus) + location/availability tile 5 cols; tech stack tile (all `skills` groups) full width. Section id `about` stays on the about tile for the nav link.
- [ ] Tablet (≤900px): 2 cols; mobile (≤560px): 1 col; JSON card scrolls horizontally inside itself, never the page.
- [ ] Remove the typing script; add a one-time fade of JSON lines (skipped under reduced motion).
- [ ] Build + screenshots.

### Task 3: Projects grid and cover placeholder

**Files:** Modify `src/components/Projects.astro`, `src/components/ProjectCover.astro`

**Produces:** `ProjectCover` prop `size?: 'card' | 'feature' | 'page'` (default `'card'`).

- [ ] First visible project spans both columns with cover left, body right (`size="feature"`); stacks on ≤820px. When filtering, the first *visible* card gets the `feature` class (JS toggles it) so no hole appears.
- [ ] Placeholder: gradient panel, aspect 16/7 (card) / auto (feature), showing the slug as `/{slug}` and the first 3 `highlights` as `→ item` lines in mono; no empty code area. Real `cover` image unchanged.
- [ ] Filter buttons and chips use new tokens; active filter = gradient.
- [ ] Build + screenshots, including clicking a filter (check by evaluating with a quick headless run or by eye in dev server).

### Task 4: Experience full width

**Files:** Modify `src/components/Experience.astro`

- [ ] Desktop: two columns `minmax(0,1.6fr) minmax(0,1fr)`; timeline left, Education / Certifications / Languages cards right (sticky top 88px). ≤900px: single column.
- [ ] Remove the 820px max-widths.
- [ ] Build + screenshots.

### Task 5: Case study page

**Files:** Modify `src/pages/[lang]/projects/[slug].astro`

- [ ] Metrics render as extra items in the `facts` row (value in gradient text) instead of a separate full-width card row; no metrics → nothing extra.
- [ ] Cover uses `size="page"`: placeholder height capped (aspect 21/8); real screenshots keep 16/10.
- [ ] Highlights aside: hidden when empty (already), check spacing.
- [ ] Build + screenshot of `/en/projects/film-rights/` and `/id/projects/cinetica/` at 1280 and 390.

### Task 6: Header, contact, footer polish and final check

**Files:** Modify `src/components/Header.astro`, `src/components/Contact.astro`, `src/components/Footer.astro`, `src/components/WhatsAppFab.astro` only where old tokens (`--accent`, `--accent-2`, `--accent-ink`, `--warn`) are used.

- [ ] Replace old token names everywhere: `grep -rn "accent" src` returns no stale references.
- [ ] Contact section label `POST /contact`; compact padding.
- [ ] Full check: EN/ID × dark/light × 1280/390, plus 768px once. No horizontal scroll at 390 (`document.documentElement.scrollWidth === 390`).
