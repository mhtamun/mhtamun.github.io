---
name: AI FDE Positioning
overview: Reposition the portfolio and a LinkedIn paste-pack around an honest AI Forward Deployed Engineer narrative—keeping employer job titles factual—while adding Mindnetik (CEO), correcting Ahsan to remote consultant advisor, featuring TakeNow as partner-built commerce, and expanding AI tooling skills.
todos:
  - id: rewrite-hero-summary
    content: Rewrite hero title/description and summary textBig/textSmall for AI FDE (no job-search location language)
    status: completed
  - id: fix-ahsan-add-ventures
    content: Correct Ahsan to Consultant Advisor; add Mindnetik CEO and TakeNow Partner experience entries
    status: completed
  - id: projects-minderp-takenow
    content: Add TakeNow Store as featured personal/partner build; MindERP only via Mindnetik experience (company product, not personal build)
    status: completed
  - id: skills-ai-category
    content: Add AI Engineering skills (Cursor, Claude, prompts, harnesses, agents, LLMs, local LLM/gateway)
    status: completed
  - id: linkedin-paste-pack
    content: Write docs/linkedin-ai-fde-paste.md headline + About + experience blurbs
    status: completed
  - id: seo-print-verify
    content: Refresh SEO keywords if needed; verify print view and local site render
    status: completed
isProject: false
---

# AI FDE Career Positioning Plan

## Intent

Make recruiters for **AI Forward Deployed Engineer** roles immediately see: you already work like an FDE—learn messy business logic, ship medium SaaS/ERP-class systems alone or as the technical owner, deploy to cloud/VPS/cPanel, and use modern AI tooling as leverage—without rewriting current employer job titles. (Job-search preferences like offshore/relocation are private context only—never written into site or LinkedIn paste copy.)

## Approaches considered

- **Claim FDE as current job title everywhere** — Rejected. You stay SSE L-III at Vivasoft; inventing an FDE employer title breaks trust.
- **Soft SSE-only refresh** — Rejected. Too weak for FDE search and LinkedIn headline goals.
- **Honest dual signal (chosen)** — Keep Experience job titles factual; put **AI FDE** in headline/About; prove it with Mindnetik/MindERP, TakeNow, government/client embeds, and AI skills.

## Hard constraints

- Do **not** change employer or role title for Vivasoft (Senior Software Engineer L-III).
- Do **not** claim “Forward Deployed Engineer” as a past/current employer title.
- Ahsan Technologies: **Consultant Advisor (remote)** — not Tech Lead.
- LinkedIn is manual later; ship a **headline + About paste pack** from the same copy.
- Quiet Boutique UI stays; this is content/SEO positioning in data.
- Do **not** mention offshore, relocation, open-to-work, or job-search location preferences anywhere (site, print, LinkedIn paste pack).

## Positioning formula

**Headline (site hero title + LinkedIn headline):**

`Business logic in. SaaS out. | AI Forward Deployed Engineer`

Why this one: catchy, outcome-first, FDE-shaped without inventing an employer title; Senior Software Engineer stays accurate in Experience / About, not crowded into the headline. ERP/production proof shows up in About, MindERP, and projects—not jammed into the headline.

**About thesis:** AI-native engineer who can own a medium SaaS/ERP-shaped product end-to-end—discovery → business logic → build → deploy (AWS / Firebase / VPS / cPanel)—and who uses Cursor/Claude, agents, prompts, harnesses, and local LLMs as an AI gateway to move faster alone. Senior Software Engineer L-III remains the factual employer title.

**Proof stack (in this order of emphasis):**

1. Mindnetik Founder & CEO — company sells SaaS/ERP products (e.g. MindERP) with dedicated **dev + business teams** (not a personal solo build)
2. Client/government embeds already on CV (RJSC/USAID, OpenCRVS/UNICEF-ADB, SSF, TU Delft)
3. TakeNow partner + **sole technical build** (Next monolith → cPanel ecommerce + back office)
4. Ahsan remote advisory
5. Vivasoft SSE L-III (kept factual; bullets lightly FDE-angled without title change)

## Research locked in

**FDE (market):** Embed with customer/domain, scope ambiguous problems, ship production systems, feed learning back—vs classic SSE (core product) and vs SE (demo/sale). Sources: Pragmatic Engineer, OpenAI FDE JD, PostHog.

**[mindnetik.com](https://mindnetik.com):** Software/digital transformation co, Dhaka (Impetus Center), products include **MindERP** (modular CRM/POS/finance/inventory/HR/projects), MindEDU, MindHEALTH, MindPAY, MindCLOUD, etc. Services: custom software, intelligent automation, AI/ML. URL: `https://mindnetik.com`.

**[takenow.store](https://takenow.store):** Live BD ecommerce (COD, returns), categories electronics/gadgets/toys/kitchen; Next monolith you built, cPanel deploy, minimal but full ecommerce + back office. URL: `https://takenow.store`.

## Where things go in the site

Primary file: [`src/data/portfolio-data.ts`](src/data/portfolio-data.ts). Print/SEO/components already consume it ([`print-view.tsx`](src/components/print-view.tsx), [`layout.tsx`](src/app/layout.tsx), hero/summary/experiences/skills/projects).

```mermaid
flowchart TD
  headline[Hero_and_LinkedIn_headline]
  about[Summary_About]
  exp[Experiences]
  proj[Projects]
  skills[Skills_AI_category]
  pack[LinkedIn_paste_doc]
  headline --> about
  about --> exp
  exp --> proj
  skills --> pack
  about --> pack
  headline --> pack
```

### 1. Hero + summary

- `hero.title` → AI FDE dual headline above.
- `hero.description` → one sentence: AI FDE who owns medium SaaS/ERP from business logic to cloud/cPanel deploy.
- `summary.textBig` / `textSmall` → rewrite around FDE shape + AI leverage + Mindnetik (CEO of product company) + client embeds + TakeNow hands-on build; keep nine years / React-Node truth. Do not claim you personally built MindERP.

### 2. Experiences (facts preserved)

| Entry                        | Change                                                                                                                                                                                                                                                                                                |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vivasoft SSE L-III           | Title/company/dates **unchanged**. Lightly retouch bullets toward delivery/ownership language only.                                                                                                                                                                                                   |
| **Mindnetik** (new)          | `Founder & CEO` · `https://mindnetik.com` · **November 2026 – Present**. Bullets: lead the company; product line includes MindERP and other SaaS offerings sold with **dev teams + business team**; client discovery, delivery oversight, AI/automation direction. **Never** “I built MindERP alone.” |
| Ahsan Technologies           | Title → **Consultant Advisor**; period stays Dec 2020 – Present; bullets = remote advisory / architecture guidance — **remove Tech Lead** framing.                                                                                                                                                    |
| DSI / older                  | Keep titles; optional FDE-tone tighten on existing bullets.                                                                                                                                                                                                                                           |
| **TakeNow** (new experience) | `Partner & Technical Builder` · **July 2026 – Present** · link store. **Chosen:** both a short experience row + featured project for LinkedIn parity.                                                                                                                                                 |

### 3. Projects

- **Do not** add MindERP as a personal featured project. It is a **Mindnetik product** sold by the company with team delivery—mentioned under Mindnetik experience (+ About) with link `https://mindnetik.com`, not as “built by Maruf.”
- **TakeNow Store** (add near top) — company TakeNow / Partner · timeline **Jul 2026 – Present** · url `https://takenow.store` · Next.js monolith ecommerce + back office · reshaped for **cPanel** deploy · COD commerce in BD · this **is** the hands-on solo/partner technical build.

Existing standouts (RJSC, OpenCRVS, SSF, DROBBOO, TU Delft) keep career signals; no need to invent AI into old projects.

### 4. Skills

New category **AI Engineering / Agent Tooling** (or similar), including:

- Cursor, Claude (as IDE/copilot)
- Prompt engineering
- Agent harnesses / how agent loops work
- LLMs, local LLM deployment, AI gateway patterns

Keep existing cloud/deploy skills (AWS, Firebase, Docker, etc.)—they back the “alone to production” claim.

### 5. LinkedIn paste pack (must)

Create [`docs/linkedin-ai-fde-paste.md`](docs/linkedin-ai-fde-paste.md) with:

- Headline (exact)
- About (short + long)
- Suggested Experience blurbs for Mindnetik, TakeNow, Ahsan correction
- Note: leave Vivasoft title as-is on LinkedIn
- No open-to-work / offshore / relocation language

No LinkedIn API posting.

### 6. SEO / print

- [`layout.tsx`](src/app/layout.tsx) keywords: add Forward Deployed Engineer, AI FDE, SaaS, ERP, Mindnetik (via data-driven keywords where possible).
- Print view inherits experience/project changes automatically; verify Mindnetik + TakeNow appear.

## Out of scope

- Changing Vivasoft employer title
- Quiz restyle
- Auto-updating live LinkedIn
- Fabricating AI work onto unrelated historical projects
- Any public mention of offshore, relocation, or open-to-work status
- Claiming personal/solo authorship of MindERP or other Mindnetik product builds

## Dates (confirmed)

- Mindnetik CEO: **November 2026 – Present**
- TakeNow Partner: **July 2026 – Present**
- Ahsan is advisory-only for listed period wording (no “Tech Lead”)

## Success criteria

- First viewport reads AI FDE without lying about current employer title
- Mindnetik + mindnetik.com visible as Founder & CEO (product company; MindERP as company offering); TakeNow + takenow.store visible as partner hands-on build
- No copy implies you personally built MindERP
- Ahsan no longer says Tech Lead
- AI tooling skills visible
- LinkedIn headline/About ready to paste
- Site still builds; print CV still coherent
