# Quiet Boutique — Portfolio UI Design

**Date:** 2026-11-26  
**Status:** Approved  
**Scope:** Visual restyle of the existing Next.js static portfolio (mhtamun.github.io). Content and section order unchanged.

## Goal

Replace the cyan/teal “SaaS portfolio” look with a dark, editorial boutique atmosphere so the site reads as deliberate taste — name first, sparse chrome, career content intact.

## Visual system

| Token | Value | Role |
| --- | --- | --- |
| `--qb-ink` | `#0b1a12` | Page background |
| `--qb-ink-elevated` | `#132218` | Subtle section shifts / nav scroll |
| `--qb-parchment` | `#f4f1ea` | Primary text |
| `--qb-muted` | `rgba(244,241,234,0.65)` | Secondary text |
| `--qb-line` | `rgba(244,241,234,0.12)` | Hairline dividers |
| `--qb-burgundy` | `#6b1f2a` | Primary CTA |
| `--qb-forest-wash` | soft radial green | Atmosphere (not blobs) |

**Typography**

- Display: Cormorant Garamond (or Libre Baskerville) — hero name, section titles, company/project names
- UI/body: Source Sans 3 (or DM Sans) — nav, labels, paragraphs
- Labels: uppercase, tracked (~0.12–0.16em), small

**Geometry**

- Radius: 2px max (near-square). No pills, no full-round avatars in hero.
- CTAs: filled burgundy + outlined parchment. No gradients on buttons.
- Cards: prefer hairline separators and open layout; bordered blocks only where interaction needs a container.

## Layout

### Nav

- Fixed, transparent over ink; densifies to `--qb-ink-elevated` on scroll
- Left: monogram `MH` (serif)
- Right: sparse links (Summary, Experience, Skills, Projects, Education, Interests, Quiz, Print)
- Light text; underline or opacity hover — no cyan

### Hero (first viewport)

One composition only:

1. Name (hero-level serif, stacked or large single line)
2. Title (uppercase tracked label)
3. One supporting sentence
4. Two CTAs
5. Rectangular portrait (right on desktop, above on mobile) — mild grade, thin border

No concentric pulse rings, no gradient-text name, no floating particles in the hero.

### Sections (Summary → Interests)

- Same IDs and data from `portfolio-data.ts`
- Section marker: small uppercase label + serif H2
- Experience / education: timeline via hairlines, not cyan dots
- Skills: rows or quiet lists — not colorful pill clouds as the visual idea
- Projects: open rows or thin-bordered items; tags as muted text, not cyan chips
- Footer: minimal, matching ink + parchment

### Atmosphere & motion

- Remove cyan/teal parallax blobs and floating circles from `page.tsx`
- Optional subtle radial wash in CSS only
- Keep: scroll progress (recolored), fade/rise on enter
- Drop: float/pulse blob noise, heavy parallax mid-layer decoration

### Print

- Print stylesheet / `PrintView` stays light and CV-practical
- Screen theme must not break print (existing `print:` / hidden print block pattern)

## Out of scope

- Quiz page restyle
- Content / career-signal edits
- LinkedIn sync
- New routes or IA changes

## Success criteria

- First viewport passes the brand test: removing nav still reads as Maruf’s site
- No cyan/teal decorative system remains on the home page
- Desktop and mobile both load cleanly; content unchanged
- Print CV still usable
