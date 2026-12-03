# Voiceprint: the design direction from December 2026

Status: **in progress.** The owner chose this direction on 27 Nov 2026 and its colours on 28 Nov 2026. It replaces the "engineering logbook" look in [`REDESIGN_PLAN.md`](REDESIGN_PLAN.md) §1 and the visual decisions in [`DESIGN_PLAN.md`](DESIGN_PLAN.md); their content, accessibility and performance rules still hold.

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

## Steps

Each step is one pull request with a Vercel preview; nothing merges without the owner's OK.

1. Content refresh on the old design. **Merged 28 Nov 2026 (#16).**
2. SmartCP case study. **Merged 3 Dec 2026 (#17).**
3. Foundations. **Merged 3 Dec 2026 (#18).** Colour tokens, Archivo as the body face, the icon, share cards, the design check and `/system/`. The page layouts are unchanged, so the site reads as the old structure in the new colours and type.
4. **Home page (this step):** the hero is rebuilt around the headline wave (`WaveHeadline.astro`), the illustrative call (`CallPanel.astro`) and the signal strip (`SignalStrip.astro`); the facts run as one band under it, the primary button is the one coral fill, and statuses are flat pills. The sections below the hero keep their layout: in the new colours and type they already read as part of the system.
   - The wave never moves the layout: each letter keeps its resting box and its neighbours are shifted with transforms, so layout shift stays at zero.
   - The orchestrated moment lasts under five seconds and then stops, so no pause control is needed (WCAG 2.2.2); pointer movement and Replay are the visitor's own actions.
   - The 220 px portrait beside the facts is gone from the home page; the 88 px face beside the name shows at every width.
5. Case study pages: reading layout, figures, the illustrative call and margin notes.
6. The remaining pages: CV on screen, contact, privacy, the not-found page.
7. Checks and handover: accessibility, reduced motion, phones, load speed and print; plan documents closed.
