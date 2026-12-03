# Voiceprint: the design direction from December 2026

Status: **built and live** (December 2026). The owner chose this direction on 27 Nov 2026 and its colours on 28 Nov 2026. It replaces the "engineering logbook" look in [`REDESIGN_PLAN.md`](REDESIGN_PLAN.md) §1 and the visual decisions in [`DESIGN_PLAN.md`](DESIGN_PLAN.md); their content, accessibility and performance rules still hold. The artboards in `docs/design/` show the launch design and are kept as history.

Review page with the working sketch and every colour pairing that was considered: https://claude.ai/artifact/MSFaNy7VYdsUmtuoimPAcx (private to the owner).

## The idea

The lead skill is voice AI, so the type behaves like a voice. A wave of width and weight travels through the headline as if it were being spoken, and the letters answer the pointer. A signal line runs down every page where the notebook margin used to be. The hero shows an illustrative call with the system's actions visible, which is what the agents do.

## Decisions

| Topic | Decision |
| --- | --- |
| Colours | **Petrol and coral.** A deep sea-green ground and one warm signal colour, in a dark and a light theme. Values live only in `src/design/tokens.ts`; `/system/` shows them with measured contrast. |
| Themes | Dark and light, following the visitor's system setting by default, with the manual switch kept. The stored names stay `night` and `paper`, so a saved choice still applies; the switch reads "Dark" and "Light". |
| Type | **Archivo for everything on screen**: condensed for headings, normal width for body text, and the full width and weight range for the headline wave. IBM Plex Mono for labels and code-like lines. One variable font file. |
| The CV | Unchanged. The CV page keeps Source Serif 4 on screen and in print, and print uses its own black-on-white palette (`printPalette`), so the PDF does not move with the site's look. |
| Flat | No gradients, shadows or blur: the look is colour, type and one line. `npm run lint:design` still fails on them, and now also on any colour written outside the tokens. |
| Motion | One orchestrated moment (the headline wave) and the signal line. Everything stops under reduced motion, where the headline shows a still wave. |
| Stays | Astro, static pages, content as files, no client or people names, WCAG 2.2 AA, no layout shift on load, every CI check. |

## How it was built

The first four steps each had their own pull request. From the fifth on, at the owner's request (3 Dec 2026), the remaining work went in as one pull request and one deployment; use that as the default for future changes to this site unless the owner asks otherwise.

1. Content refresh on the launch design. Merged 28 Nov 2026 (#16).
2. SmartCP case study. Merged 3 Dec 2026 (#17).
3. Foundations: colour tokens, Archivo as the body face, the icon, share cards, the design check and `/system/`. Merged 3 Dec 2026 (#18).
4. Home page: the hero rebuilt around the headline wave (`WaveHeadline.astro`), the illustrative call (`CallPanel.astro`) and the signal strip (`SignalStrip.astro`); the facts as one band; a coral primary button; flat status pills. Merged 3 Dec 2026 (#19).
   - The wave never moves the layout: each letter keeps its resting box and its neighbours are shifted with transforms, so layout shift stays at zero.
   - The orchestrated moment lasts under five seconds and then stops, so no pause control is needed (WCAG 2.2.2); pointer movement and Replay are the visitor's own actions.
   - The 220 px portrait beside the facts is gone from the home page; the 88 px face beside the name shows at every width.
5. Everything else, in one pull request: the case study, CV, contact, privacy and not-found pages were reviewed in the new system and needed no layout changes. Every button and control is fully rounded, the phone menu's CV button is the coral fill, the illustrative call on the Jayne Bandy AI page sets what the system does in coral, and the privacy notice names the themes as the switch does (Light, Dark, Auto).

## Left as it was, on purpose

- The page structure below the home hero (work rows, timeline, proof grid, principles, contact) and the case study layout: in the new colours and type they read as part of the system.
- Print: the CV PDF and printed case studies keep the black-on-white print palette.
