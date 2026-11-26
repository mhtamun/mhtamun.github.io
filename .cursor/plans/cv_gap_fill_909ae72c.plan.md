---
name: CV gap fill
overview: Add the career-signal facts from the VisualCV that the site never states — USAID on RJSC, UNICEF and ADB on OpenCRVS, and TU Delft plus team lead on Tapp Water. No LinkedIn app in this pass. You update LinkedIn by hand from the finished site.
todos:
  - id: enrich-data
    content: Add USAID, UNICEF, ADB, and the TU Delft team-lead role to portfolio-data.ts
    status: completed
  - id: print-cv
    content: Add GitHub and LinkedIn to the print header, and keep Tapp Water visible once its company is TU Delft
    status: completed
  - id: verify
    content: Check those facts on the site and in print preview
    status: completed
isProject: false
---

# Career facts from the CV

LinkedIn stays a link. You copy from the finished site into LinkedIn yourself.

The site stays the record in [src/data/portfolio-data.ts](src/data/portfolio-data.ts). Dates, the nine-year summary, Eniro, and PiHr stay as they are. New text goes into the existing project descriptions and the Tapp Water company field, so the current sections render it with no new UI.

## What gets added

Only facts in the same class as “RJSC was USAID-funded”: a funder, an institution, or a lead role the site currently hides.

- **RJSC:** say the government registration platform was USAID-funded. Dates stay June 2023–April 2024. Spring Boot and PostgreSQL stay. Oracle stays off; it is a database name, not a career signal.
- **OpenCRVS:** say the civil-registration work was monitored by UNICEF and funded by ADB. The existing UNDP wording stays. Redux and Styled Components stay in the skills list only.
- **Tapp Water:** company becomes TU Delft, Netherlands. The description adds that you were the Android engineer and team lead for the rural water-utility apps. The site end date (September 2022) stays. “Other Projects” is what currently hides the client.

## Left as on the site

Libraries, IDEs, operating systems, one-month date differences, and “Remote” versus “Part-time”. Generic Agile, TDD, and BDD lines. Extra stack detail for SSF, DROBBOO, REAMO, Twisker, and Olwel. The site already describes those projects. bKash is already in the project title, with Dynamic Solution Innovators as the employer.

References stay unpublished. The CV lists other people’s phone numbers and emails.

Early roles stay behind the existing toggle.

## Print CV

Two edits in [src/components/print-view.tsx](src/components/print-view.tsx):

- The header gains GitHub and LinkedIn beside the contacts already printed.
- Tapp Water still prints after the company changes from “Other Projects” to TU Delft. The personal-projects filter keeps only “Other Projects”, and the experience block only nests projects for Vivasoft, Ahsan, and DSI, so TU Delft would otherwise vanish.

SSC, interests, and the four-project cap on DSI stay. Those cuts keep the print CV short. The screen still has the full list.

## Check

On the local site, RJSC mentions USAID, OpenCRVS mentions UNICEF and ADB, and Tapp Water shows TU Delft and team lead. In print preview, those three read correctly, and GitHub and LinkedIn are in the header.
