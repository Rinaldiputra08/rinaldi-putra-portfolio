# Portfolio redesign — "API response" + bento grid

## Intent
Old look (dark terminal, neon green) reads as a common template and leaves large empty areas. Goal: a tidier, responsive, more distinctive look that still feels IT, but is general (not tied to the film industry). Audience: recruiters in Indonesia and abroad.

## Goals
- Remove dead space: tighter section spacing, full-width layouts, no half-empty placeholders.
- New palette: deep navy bg #0B0D17, violet→cyan gradient accent, coral for CTAs; light mode kept.
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels).
- IT feel: hero "API response" card (GET /api/rinaldi → 200 OK JSON), endpoint-style section labels (GET /projects), subtle dot pattern.
- Responsive: 390px mobile up to 1440px desktop.

## Non-goals
- No content or i18n changes; no new dependencies beyond fonts (Google Fonts link).

## Approaches considered
Cinema theme, blueprint/ERD, clean editorial: all rejected by the user (too industry-specific or not attractive). Picked: general tech look with API-response hero + bento grid.

## Design
- Hero + About merged into a bento grid: intro tile, API card tile, stats tiles, location/availability tile, tech stack tile.
- Projects: first project as a wide featured card; rest in a 2-column grid. Cover placeholder becomes a short gradient panel listing a few of the project's endpoints/features; real screenshots replace it when present.
- Experience: full width; timeline left, Education + Certifications + Languages right (stacks on mobile).
- Case study: smaller cover placeholder; metrics move into the facts row.
- Contact: compact band; footer unchanged.

## Left to the builder
Exact spacing scale, card radii, animation details (respect reduced motion).
