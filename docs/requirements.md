# Requirements baseline (Task 1)

**Audience:** recruiters, internship coordinators, teachers, classmates. **Goal:** present the owner's education, skills and plans in Kazakh, Russian and English.
**Scope:** 6 static pages, language switcher, contact form (mailto). **Exclusions:** no login, no database, no server-side code, no private data.
**Constraints:** free hosting (InfinityFree), free vibe-coding tokens, deadline 06.12.2026. **Risks:** translation errors, privacy oversharing, AI-generated false claims, static-hosting routing.

## Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Home page with short introduction and language selector | Must |
| FR-02 | Education page: KBTU (3rd year), previous school (Turar Ryskulov school-lyceum, Taraz) | Must |
| FR-03 | Subjects page: Algorithms and Data Structures, Flutter, Intro to ML, Web Development, OOP | Must |
| FR-04 | Achievements & activities: regional chess competition, KBTU women's futsal team, KBTU JanaTolqyn volunteering | Must |
| FR-05 | Future plans page | Must |
| FR-06 | Contact page: email, LinkedIn, validated form, privacy statement | Must |
| FR-07 | KK / RU / EN switcher on every page, user stays on the same page | Must |
| FR-08 | Page title, meta description and html lang change with language | Should |
| FR-09 | Language choice is remembered between visits | Could |

## Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Works on mobile and desktop without horizontal scrolling |
| NFR-02 | Usability | Any page reachable within 2 clicks; mobile menu |
| NFR-03 | Accessibility | Semantic HTML, alt text, visible keyboard focus, WCAG AA contrast, reduced-motion support |
| NFR-04 | Privacy | No phone, address, grades, documents or ID numbers published |
| NFR-05 | Security | HTTPS only; form input validated; no secrets in repository |
| NFR-06 | Performance | Page loads in under 3 s on a normal connection; no external scripts or fonts |
| NFR-07 | Maintainability | All texts in separate JSON files; colors defined once as CSS variables; README + AGENTS.md |

## User stories and acceptance criteria
| Story | Acceptance criteria |
|---|---|
| **US-01** As a visitor I want to switch language so that I can read the site in my language. | **AC-01** Given the site is open in Kazakh, When I click RU then EN, Then all visible text changes language and the page stays the same. **AC-02** Given I am on Contact (or Education), When I switch language, Then I stay on that page. **AC-03** Given any language, When I view text, Then Kazakh letters (ә ғ қ ң ө ұ ү һ і) display correctly. |
| **US-02** As a recruiter I want to see education and subjects so that I can judge the background. | **AC-04** Given I open the site, When I use the navigation, Then all 6 pages open with correct content. |
| **US-03** As a visitor I want to read achievements and plans. | **AC-05** Given I open Achievements, Then chess, futsal and volunteering are listed. |
| **US-04** As a mobile user I want a usable layout. | **AC-06** Given a phone-sized screen, When I open any page, Then there is no horizontal scroll and the menu works. |
| **US-05** As a visitor I want to contact the owner without exposing private data. | **AC-07** Given I submit an empty/invalid form, Then error messages appear in the active language. **AC-08** Given I submit valid data, Then my email app opens prefilled and the site does not claim the message was sent. |
| **US-06** As a visitor I want to know what data is published. | **AC-09** Given I open Contact, Then a privacy statement is visible and no phone/address is shown. |
| (technical) | **AC-10** The site opens via HTTPS with no missing assets. **AC-11** Refreshing a page (/#/education) does not give 404. **AC-12** External links open safely in a new tab. **AC-13** All controls are reachable by keyboard. **AC-14** The site works in at least two browsers. |

## Backlog and iterations
| Iteration | Content | What changed |
|---|---|---|
| 1 | Generate first version from prompt (FR-01..FR-08), repo, README, AGENTS.md | First usable output saved |
| 2 | Fixes: remove stock photo, correct name spelling, mailto form (no fake success), static-hosting deployment, add Taraz, remove external og:image, design + animation, portrait photo | Corrections after review of the generated result |
| 3 (planned) | Testing, traceability, documentation, launch | |

> TODO (owner): record real teacher checkpoint feedback (Checkpoint #01-#05) in the "What changed" column. Do not invent feedback.
