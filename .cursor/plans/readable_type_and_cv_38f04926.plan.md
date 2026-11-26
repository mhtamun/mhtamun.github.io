---
name: Readable type and CV
overview: "Make the on-screen reading text larger and brighter while keeping Cormorant for the name and section titles, and make the printed CV a job application: a straight title, no Mindnetik or TakeNow, and no duplicate social URLs."
todos:
  - id: type-scale
    content: Brighten and enlarge prose, restyle the hero title line, set display headings to weight 600
    status: completed
  - id: title-copy
    content: Set hero and footer title to Forward Deployed Engineer | Senior Software Engineer L-3
    status: completed
  - id: print-cv
    content: Print-only summary, drop Mindnetik and TakeNow, drop GitHub and LinkedIn from the print header
    status: completed
  - id: hero-links
    content: Add GitHub and LinkedIn under the hero buttons
    status: completed
  - id: verify
    content: Check the first screen and print preview on desktop and a narrow viewport
    status: completed
isProject: false
---

# Readable type and a job CV

The live site keeps its content, including the About text and the Mindnetik and TakeNow experience entries. The printed CV is a separate, stricter view. Link previews and the meta description still use the short summary, so a Google snippet can still mention Founder and CTO. That stays, because this pass is print-only.

## Type

Cormorant Garamond stays on the name, section titles, and the display headings (company, project, degree). Those headings use weight 600 so the thin serif is a real cut, not a faux bold. Source Sans 3 stays the body font.

What changes is the text people actually read:

- The line under the name in [`src/components/hero.tsx`](src/components/hero.tsx) stops using `.qb-label` (11px, wide-tracked, uppercase, 65% opacity). It becomes Source Sans, normal case, about 18–20px, near-full parchment.
- Prose in the hero, About, experience, skills, projects, and education moves from 14px at 65% opacity to 16px at about 90% parchment. A `--qb-body` token in [`src/styles/globals.css`](src/styles/globals.css) carries that color. Nav labels, section eyebrows, and dates stay the small uppercase labels.

The line under the name becomes **Forward Deployed Engineer | Senior Software Engineer L-3**, from `hero.title` in [`src/data/portfolio-data.ts`](src/data/portfolio-data.ts). Forward Deployed Engineer comes first so that is the role people read before the L-3 title. The supporting sentence under it stays. The footer title uses the same string so the page does not show a second wording.

## Printed CV

In [`src/components/print-view.tsx`](src/components/print-view.tsx):

- Headline uses that same title (it already prints `hero.title`).
- Experience list skips `Mindnetik` and `TakeNow`. The TakeNow Store project is nested under that job, so it leaves the printout with it. The project card stays on the site.
- Summary is a print-only string, not `textSmall`. Copy leads with the same emphasis: "Forward Deployed Engineer and Senior Software Engineer. About 12 years, from Android and Java into web and larger systems. Cursor, Claude, agents, and LLMs are how I move day to day."
- Header keeps location, email, phone, and `https://mhtamun.github.io`. GitHub and LinkedIn come off that block.

## First screen links

GitHub and LinkedIn sit in the hero, under the two buttons, in Source Sans at a readable size, using the URLs already in `summary.contactInfo`. On a phone they stay in the text column, above the portrait. About and the footer keep their copies.

```
MARUF
HOSSAIN
Forward Deployed Engineer | Senior Software Engineer L-3

I take messy work...

[See experience]  [See projects]
GitHub    LinkedIn
```

## Check

Open the home page and confirm the first screen: readable title and paragraph, both links visible without scrolling, About and the two roles still present further down. Print preview: new headline, no Mindnetik, no TakeNow, no GitHub or LinkedIn, portfolio URL still there. Desktop and a narrow viewport.
