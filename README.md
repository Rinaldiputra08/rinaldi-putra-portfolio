# Portfolio

Bilingual (EN / ID) portfolio built with [Astro](https://astro.build), deployed on Vercel.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Edit your profile

Everything that is not a project lives in `src/data/profile.ts`: name, tagline, about,
WhatsApp number, email, socials, skills, experience and CV links. Lines marked `TODO` still
hold placeholders. UI labels for both languages are in `src/i18n/ui.ts`.

## Add a project (no code changes)

1. Create a folder in `src/content/projects/`, e.g. `src/content/projects/my-project/`.
2. Add `en.md` (required) and `id.md` (optional; English is shown if it is missing).
3. Put screenshots in the same folder and reference them in the front matter.
4. Push. Vercel rebuilds the site.

```markdown
---
title: My Project
summary: One sentence about what it is and who uses it.
category: E-commerce
role: Backend Developer (API + CMS)
period: Jan 2027 – Present
status: Live, internal
stack: [Laravel, React, MySQL]
tags: [Laravel, React]        # filter buttons on the home page
featured: true                # false = hidden from the home page
order: 5                      # lower comes first
cover: ./01-dashboard.png     # optional, a code placeholder is shown without it
gallery:                      # optional
  - src: ./02-detail.png
    caption: Order detail screen
highlights: [Feature one, Feature two]
metrics:                      # optional
  - value: '10k+'
    label: Orders per month
---

## The problem
...

## What I built
...
```

If a field is wrong or missing, `npm run build` stops with a message naming the file and field,
so a broken page is never deployed.

## Other files

- `public/og.png`: 1200×630 preview image shown when the link is shared on WhatsApp or LinkedIn.
- `public/cv/`: put `cv-en.pdf` and `cv-id.pdf` here and set their paths in `profile.ts`.
- `astro.config.mjs`: set `site` to your real domain.

## Interactive bits

- `/api/profile.json`, `/api/skills.json`, `/api/projects.json`, `/api/contact.json` are real static JSON files
  generated from `src/data/profile.ts` and the projects (`src/lib/api.ts`). The hero's API playground shows the same data.
- ⌘K / Ctrl+K opens the command menu (`src/components/CommandPalette.astro`). Typing "hire" shows an easter egg.
- Card glow and tilt, magnetic buttons, counting numbers and the timeline animation live in `src/scripts/interactions.ts`
  and are skipped for visitors who prefer reduced motion.
- Project cards show an animated system diagram until a cover screenshot is added. Edit the boxes per project in
  `src/data/architecture.ts`. Tech logos come from the `simple-icons` package (`src/lib/logos.ts`).
- Your photo: put it in `public/` and set `photo` in `src/data/profile.ts`; personal facts live in `beyondCode` there.
