# Voiceprint: the design direction from December 2026

Status: **built and live** (December 2026). The owner chose this direction on 27 Nov 2026 and its colours on 28 Nov 2026. It replaces the "engineering logbook" look in [`REDESIGN_PLAN.md`](REDESIGN_PLAN.md) §1 and the visual decisions in [`DESIGN_PLAN.md`](DESIGN_PLAN.md); their content, accessibility and performance rules still hold. The artboards in `docs/design/` show the launch design and are kept as history.

Review page with the working sketch and every colour pairing that was considered: https://claude.ai/artifact/MSFaNy7VYdsUmtuoimPAcx (private to the owner).

## Second pass, 4 Dec 2026: light, glass and depth

The first version shipped on 3 Dec and the owner found it still boring: it was the launch layout in new colours with one animated headline. The brief for the second pass, in his words and choices: immersive motion; glow, glass and depth; big visuals of the work; every section rebuilt; darker and more electric. He reviewed the home page as a working preview before anything was built further, and two of his comments shaped it: the background light must belong to the hero, and the top of the page must be about him, not one product.

What the second pass is:

| Topic | Decision |
| --- | --- |
| Colours | **Near-black with two lights.** Coral stays the signal, the colour of a human voice; cyan (`--cool`) is the machine's answer; violet (`--mid`) appears only inside a gradient between them. A light theme keeps the same roles on a pale ground. Values live only in `src/design/tokens.ts`. |
| Light | Three slow lights behind every page (`.aurora`), laid out the way the hero's ribbons run: coral from the lower left, violet low in the middle, cyan on the right. The header has no band of its own at the top of a page; frosted glass fades in on scroll. |
| Glass | Panels are translucent with a blurred backdrop, a hairline edge and a soft shadow (`.glass`); a light follows the pointer across panels marked `data-lit`. |
| Motion | Continuous: the lights, the voice field behind the home headline (`VoiceField.astro`), each project's picture (`ProjectVisual.astro`). Once: the headline wave. On scroll: panels rise in. **"Pause motion" in the footer stops everything that loops** (WCAG 2.2.2); under reduced motion it all starts still and the switch is not offered. |
| Home | Hero over the voice field with a "What I build" panel (`BuildPanel.astro`, the three lead areas, never one product); figures in spectrum type; projects as large cards with animated pictures (`WorkCard.astro`); experience as a lit list; capabilities as panels with links to the work that shows them (`CapabilityGrid.astro`, which carries what the proof grid did); proof, principles and contact as panels. |
| Other pages | Case studies open with the project's picture; figures, examples and the meta strip sit in glass. The CV is one sheet of glass, still in its serif. The row frame (`MarginRow`) is now a full-width section with a small lit caption on every page. |
| Print | Unchanged: the frame and glass are for screens (`@media screen`), so printed pages and the CV PDF keep the plain ruled layout and print palette. |
| Checks | `lint:design` no longer bans gradients, shadows or blur; it still holds colours and type sizes to the tokens. `verify` checks the capability panels, the project pictures and the motion switch in place of the proof grid, glyphs and margin rule. |

A bug found on the way: the build merged `animation-timeline` into the `animation` shorthand, which browsers reject, so no scroll-driven animation had ever run in production. Timelines now sit in a rule of their own (see the note in `motion.css`); keep them there.

The sections below describe the first version; where they differ from this section, this section wins.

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

6. Second pass (above): rebuilt after the owner's review of a working preview, in one pull request.

## Left as it was, on purpose (first version; superseded by the second pass)

- The page structure below the home hero (work rows, timeline, proof grid, principles, contact) and the case study layout: in the new colours and type they read as part of the system.
- Print: the CV PDF and printed case studies keep the black-on-white print palette.
