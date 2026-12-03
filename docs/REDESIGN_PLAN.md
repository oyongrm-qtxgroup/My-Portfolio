# Portfolio revival — implementation plan

Status: **launched 24 Oct 2026** (`main` at `add74fe` serves production). Post-launch fixes follow [`FIX_PLAN.md`](FIX_PLAN.md); its §1 decisions replace parts of §1–4 below as each step lands, and those rows are updated in the same pull request.

- Design canvas (source of truth, commentable): https://claude.ai/artifact/T6ctTPLx4F3tVGQ2pX2gue
- Snapshot of the approved artboards: [`docs/design/`](design/) — `Main` (home), `Work` (case study), `Log`, `Mobile`, `MobileMenu`, `Night*` (dark mode), `States` (motion and loading states), `System` (tokens + accessibility), `CVPage1/2` (A4 CV). Copy exact colours, sizes, spacing and copy from these files.

---

## 1. Decisions locked

| Topic | Decision |
| --- | --- |
| Direction | *Replaced in December 2026 by Voiceprint: see [`VOICEPRINT.md`](VOICEPRINT.md).* Until then: **Engineering logbook.** Plain paper, black ink, ballpoint-blue accent, red notebook-margin line, condensed form-style headings. No cards, shadows, gradients, glow, glass, 3D, particles, typing effects, custom cursor, skill bars. |
| Positioning | **AI and automation engineer** (changed 24 Oct 2026); title shown as **"Senior AI & Automation Engineer"** (25 Oct 2026, FIX_PLAN D2). An availability line sits under the intro and in the CV header (D6–D8). Headline: "I build AI and software that does the work people shouldn't have to." Audience: hiring managers first, clients second. |
| Names | Named: **Jayne Bandy AI** (always the full name), **RL Finance**, **SEED**, **Workable** (reconfirmed 24 Oct 2026; SEED and Workable get a one-clause explanation on first use), **Ziaris** (the NDIS workforce & care platform) and **SmartCP** (care-plan drafting), both cleared 25 Oct 2026; their clients stay generic. Every other project is described generically: "workforce & care platform for an NDIS provider", "retirement-village finance", "care-plan drafting for an aged-care provider". No client people's names anywhere. |
| Workable | Credit **only the modules built** (campaigns, certifications + MS Learn sync, 30/60/90 onboarding, KPI/KRA, ad-audience sync, sales booking, AI-call scheduling fix, realtime/connection fix). |
| Hours | Shown **rounded** ("650 h", "1,900+"). |
| Modes | Paper (light), Night (dark), **Auto = default** (follows OS). Manual switch in footer and phone menu. |
| Accessibility | **WCAG 2.2 AA** minimum; measured contrast in `System.dc.html`. |
| Stack | **Astro** (latest stable), static output + Vercel adapter for the contact action. Zero client framework; small vanilla scripts only. |
| Content | **Markdown/MDX content collections in the repo.** The Supabase CMS, admin panel and auth are retired. Since 25 Oct 2026 (DESIGN_PLAN DS1, Step 5) GitHub is a second, build-time source: only the repos allow-listed in `profile.yaml` (each only while public), with our own one-line description; GitHub supplies the language and the last-push date. |
| CV | Generated from the same content, A4, follows the Harvard Extension School OCS guide (see §7). |

## 2. Answers to the open items (24 Oct 2026)

| # | Topic | Answer | Applied in |
| --- | --- | --- | --- |
| 1 | Phone on the public CV | **Email only.** No phone anywhere on the site or the PDF. | Phase 5 |
| 2 | Product name | **"Jayne Bandy AI"** everywhere. No practice count is published; CV bullets use outcomes instead. | Phase 2 |
| 3 | Domain | **Stay on `*.vercel.app`** (no budget for a custom domain yet). Proposed free alias: `raymundo-oyong.vercel.app`, falling back to the current `portfolio-sigma-nine-ikzbpiwe3p.vercel.app` if taken. | Phase 6 |
| 4 | "In hindsight" paragraphs | **Drafted from the Workable timesheets and tasks:** [`docs/content/case-study-notes.md`](content/case-study-notes.md). Review the wording before publishing. | Phase 2 |
| 5 | Location line | Confirmed: "Based in the Philippines · working with QTX, Sydney". | Phase 2 |
| 6 | Visuals | **Screenshots with no client data, plus a diagram where one helps.** Capture from demo/test environments seeded with made-up data, never from production; see Phase 2. **Since 25 Oct 2026 (DESIGN_PLAN DS4, DS6, Step 4) the site also has a portrait:** ink-toned per theme from the approved masters in `src/assets/portrait/`, in the home hero (220 px beside the facts block from 1100 px; an 88 px face crop beside the name below that), on the home share card, and as JSON-LD `Person.image` (`/portrait/raymundo-oyong.jpg`); not on /cv/ (removed 25 Oct 2026). Every size is derived at build time by `src/pages/portrait/[file].ts` (sharp; no metadata). Never on the CV PDF, never the LCP element. | Phase 2 |
| 7 | Contact backend | **Astro Action → Turnstile verify → Resend email, no database.** Supabase is removed entirely. | Phase 4 |

## 3. Architecture

```
src/
  content.config.ts        zod schemas for every collection (build fails on bad content)
  content/
    profile.yaml           name, positioning, location, links, "Now" lines, figures
    work/*.mdx             6 case studies (order, no., title, line, role, period, hours, stack[], status, cv bullets)
    log/*.md               one entry per file: date, project, text, status
    roles/*.md             employment history incl. Ortigas Land and OCLP (CV + "Before QTX")
    education.yaml, certifications.yaml, awards.yaml
  layouts/Base.astro       <head>, theme bootstrap, skip link, header, footer, <ClientRouter/>
  components/              MarginRow, Stamp, WorkRow, LogRow, FigureCount, Sidenote, Footnote,
                           Diagram, Figure (+ruled placeholder), ThemeSwitch, PhoneMenu,
                           ContactForm, InkProgress
  pages/
    index.astro            home
    work/[slug].astro      case studies
    log/index.astro        full log; log/[project].astro static filter pages; rss.xml.ts
    cv.astro               HTML CV (print stylesheet = the PDF)
    404.astro              "No entry."
  actions/index.ts         contact action (Phase 4)
  styles/tokens.css        paper + night tokens, color-scheme
  styles/base.css, motion.css, print.css
scripts/cv-pdf.mjs         renders /cv to public/raymundo-oyong-cv.pdf (Playwright)
```

GitHub data (DESIGN_PLAN Step 5): `src/lib/github-data.ts` (fetch and allow-list, shared with the refresh script) → `src/lib/github.ts` (one request per build, falls back to `src/data/github-snapshot.json`) → the Proof band on `/`, a screen-only line on `/cv/`, and `/github.json` (exactly what the page shows). `.github/workflows/refresh.yml` runs `scripts/github-refresh.mjs` daily: fetch, `DENYLIST` check, compare with production's `/github.json`, and the Vercel Deploy Hook only on a difference.

Status values: `live | shipped | in-progress | handed-over` → stamp colours: accent / ink / margin red / ink 2.

## 4. Design-system implementation notes

- **Tokens** (from `System.dc.html`): paper `#F6F6F3`, ink `#141413`, ink-2 `#56564F`, rule `#D8D8D2`, ballpoint `#1D3FD8`, margin `#C8322A`; night: `#131412`, `#ECEBE6`, `#A9A8A1`, `#2E2F2B`, `#93A8FF`, `#E0604F`. Control borders use ink-2 (≥3:1).
- **Theme without flash:** inline `<script>` in `<head>` reads `localStorage.theme` (`paper|night|auto`) and sets `data-theme` before first paint; `auto` uses `prefers-color-scheme`. 300 ms background/colour cross-fade only after first paint.
- **Fonts:** self-hosted fonts, all three subset by `scripts/subset-fonts.sh`: Archivo (wdth + wght axes, used at `font-stretch: 72–80%`), Source Serif 4 (opsz pinned at 20), IBM Plex Mono 400/500. All three preloaded (Plex Mono 400 only). Archivo is `font-display: optional` (DESIGN_PLAN DS11): if it isn't there for the first paint, the fallback stays for that page view, so a late heading font can never move the page. Source Serif and Plex Mono `swap`. Every family falls back through metric-matched faces, one per local font (`size-adjust` from the average advance over the text the site renders, then ascent/descent overrides): Archivo → Arial Narrow, Avenir Next Condensed (line metrics only; its widths can't be measured here), Roboto Condensed, Arial; Source Serif → Georgia, Noto Serif (Android), Times New Roman / Liberation Serif; Plex Mono → Courier New / Liberation Mono, Noto Sans Mono / Droid Sans Mono. `npm run verify` holds every font response back 2 s and fails at CLS ≥ 0.02; `npm run perf` measures CLS and LCP on a throttled phone.
- **Layout:** desktop rows are `168px | 1fr` with the red margin line on the label column. Since 25 Oct 2026 (FIX_PLAN D12) rows collapse to one column at ≤900 px (was 760) so tablets get the roomier phone layout, and there is no margin line at the page edge on phones. From 1100 px one margin rule runs the full height of the page at the rail edge (DESIGN_PLAN DS8, Step 15), so it never breaks between bands; the per-row draw-down stays as the load motion and the width stays capped at 1240 px. The header is sticky with JS: it tucks away while scrolling down and returns on any scroll up. The ballpoint accent is for links only; stamps, notes and diagram highlights use ink.
- **Figures (DESIGN_PLAN Step 7):** inline SVG from a small spec (`src/components/Figure.astro`, layout in `src/lib/figure.ts`), wide (columns and rows, from 1100 px) and narrow (one column) placements from the same spec. Grammar: solid 1.5 px ink box = code; dashed box = the model; heavier stamp box = a person approves; dotted margin-red edge with a red label = what happens when a step fails (DS7, the only red in a figure: `verify` checks); circled numerals match a numeral hung beside the sub-heading that explains that part. Screen readers get the caption and an ordered list of the steps and the failure path. Legend on `/system/`.
- **Scales (Step 7):** space (`--space-1`…`--space-10`: 4–72 px), rules (`--rule-hair/fine/firm/heavy`: 1, 1.5, 2, 3 px), type (`--type-*`) and motion (`--motion-*`) live in `src/design/tokens.ts` next to the colours and render as custom properties. New components use them. Step 18 snapped the older literals: every font size is now a `--type-*` token (the type scale gained the sizes the site actually sets, `small` 15 to `title-l` 40, and five fluid sizes from `lead-fluid` to `display-l`); spacings on the scale became `--space-*` and those within 2 px of a step were snapped to it (10→12, 6→8, 18→20, 14→16, 22→24, 34→32); 28 px (nine places), 48 px (three), the header's 10 px padding and the 168 px rail stay literal. Breakpoints are named in `tokens.ts` (narrow 480, phone 640, menu 760, stack 900, wide 1100; margin notes moved from 1041 to 1100 px). `npm run lint:design` rejects a literal px font size or an unnamed width query outside the share cards and print.
- **Motion** (`motion.css`, values from `Main.dc.html` / `States.dc.html`):
  - Load: margin line draws (0.7 s, 110 ms stagger), intro meta fades, stamps press in at ~0.9 s. Since 25 Oct 2026 (FIX_PLAN D11) the headline is visible from the first paint and the figures render at their final value: no line-by-line set-in, no count-up.
  - Scroll: rows rise and stamps press via `animation-timeline: view()` inside `@supports`; unsupported browsers show content static. **Content is never hidden waiting for JS.**
  - Hover/focus: ballpoint underline + arrow on work rows, 6% accent wash.
  - Page change: Astro `<ClientRouter/>` with `transition:name` on the project title → becomes the case-study headline. Ink progress bar under the header only if navigation exceeds 150 ms.
  - `prefers-reduced-motion: reduce` disables all of it; count-up renders final numbers.
- **Loading states:** figures reserve their aspect ratio and show pen-ruled placeholder lines (no grey shimmer); log "load older months" button with announced results (`aria-live`); contact form idle / invalid / sending / sent ("Received" stamp) / failed (message kept).
- **Banned list is enforced** by a lint script (see §8).

## 5. Phases

Each phase ends with a Vercel preview and a review against the canvas before the next starts.

### Phase 0 — Prep (S) — done 24 Oct 2026

- [x] Rollback point recorded: legacy site is `main` at `148b5c7` (2026-03-07); last legacy production deployment `dpl_ZXiT92GCh2EKgtwRFh4n4BTGZ1nN`. (A `v1-legacy` git tag could not be pushed from the build session; create it from GitHub if wanted.)
- [x] Deleted `PORTFOLIO_VIBE_PROMPT.md` and `.github/prompts/*` (old neon-look instructions).
- [x] README rewritten for the rebuild.
- [x] Removed the personal phone number and street address from `supabase/seed_resume.sql`, and purged them from all git history (rewrite + force-push of `main` and this branch, approved by the owner on 24 Oct 2026). Commit IDs changed; the legacy tip is now `148b5c7`.
- [x] ~~Export of the legacy Supabase content~~ — skipped by the owner's decision (losing it is acceptable). Contact-form messages in that database are the owner's to export privately if wanted.

### Phase 1 — Foundation (M) — built 24 Oct 2026, awaiting preview review

- [x] Vite SPA replaced with **Astro 7.4.2** (TypeScript strict) + `@astrojs/vercel` 11, static output. All legacy code, Supabase files and dependencies removed. Requires Node ≥ 22.23.4 (Vercel builds on 24.x).
- [x] Tokens in `src/design/tokens.ts` (single source; inlined as CSS; `/system` computes contrast from them).
- [x] Self-hosted variable fonts (Archivo wdth, Source Serif 4 opsz, Plex Mono 400/500) with measured fallback metrics; the two headline/body files are preloaded.
- [x] `Base` layout: no-flash theme bootstrap (paper / night / auto, follows OS changes), `<ClientRouter/>`, skip link, header, footer with theme switch, phone margin line on the page edge.
- [x] `MarginRow` and `Stamp` components; load motion (margin draw, line-by-line headline, fades, stamp press) with reduced-motion kill switch.
- [x] Pages: `/` (Phase 1 shell: hero, Now, figures), `/system` (noindex system sheet), 404 "No entry."
- [x] Scripts: `lint:design` (anti-template), `lint:denylist` (reads the `DENYLIST` secret), `verify` (axe WCAG 2.2 A/AA, no sideways scroll, reduced motion, screenshots at 390/768/1440 × paper/night). All pass locally: 0 type errors, 0 axe violations.
- [x] CI workflow `.github/workflows/ci.yml` runs all of the above on PRs and `main`.
- [ ] Owner reviews the Vercel preview against the canvas.
- Known: `npm audit` reports advisories in `@vercel/functions` / `@vercel/oidc` (adapter dependencies used only by server functions). The site has none yet; re-check before Phase 4 adds the contact action.

### Phase 2 — Content (M) — reworked 24 Oct 2026 after owner review, awaiting read-through

First version (6 case studies, 49-entry dated log, "2026 in figures" with hours and tasks) read like a weekly status report. Reworked on the owner's call:

- [x] **No effort metrics anywhere**: no hours logged, tasks closed or per-item status lists. Numbers only describe outcomes (6.5 s → 1 s, 70–80% less manual SAP work).
- [x] **Notes replace the log**: 10 short stories (`src/content/notes/*.md`): what went wrong or surprised me, and what it changed. Month and year only, no stamps. Home shows the latest 3; `/notes/` has all of them.
- [x] **Four case studies, written as stories**: § 1 The problem · Fig. 1 · § 2 What I did (headed paragraphs, outcomes not feature lists) · notes from the project. Workable and SEED are no longer case studies; their best moments are notes, and their CV bullets live under the QTX role.
- [x] **"Now"** is one line about current interests, not current tasks. The intro is about Raymundo; QTX appears in the location line and the CV.
- [x] Writing rules: `docs/content/WRITING.md` (the Harvard guide's language rules, minus the CV-only ones).
- [x] Every claim checked against its source record; three overstatements found and corrected. `lint:denylist` (41 names) passes.
- [ ] Owner reads the notes and case studies and flags anything wrong or not in their voice.
- Screenshots: still none (no demo environment reachable); diagrams carry the case studies.

**Third rework, 24 Oct 2026: skills first (owner-approved structure).** The notes and the case-study-first home still narrated QTX operations. After an interview with the owner the content model is now built around skills:

- [x] `skills.yaml`: three lead areas (Voice & conversational AI, Document AI you can trust, Process automation & RPA) and seven foundations (Solutions architecture, Software development, Integrations & payments, Data security & privacy, Data & reliability, Technical leadership, Working with clients), each with proof points.
- [x] `principles.yaml`: five "How I work" principles replace the notes. Notes, `/notes/` and `docs/content/case-study-notes.md` deleted.
- [x] Three project pages as evidence: Jayne Bandy AI, SAP & HR automation (Ortigas Land), care-plan drafting. **Changed 25 Oct 2026 (FIX_PLAN D5):** Jayne Bandy AI, Ziaris (the NDIS workforce & care platform), SAP & HR automation; care-plan drafting (SmartCP) is a "currently building" line in Experience and `/work/care-plan-drafting/` redirects home. Shape: challenge → approach → result → skills shown. The NDIS and retirement-village case studies are now one-line proof points.
- [x] Home: intro · figures (outcomes only) · § 01 What I do · § 02 How I build · § 03 Selected work · § 04 How I work · § 05 Experience (Ortigas on equal footing with QTX) · § 06 Write. **Replaced 25 Oct 2026 (FIX_PLAN D4):** intro · figures · Selected work · Experience · Capabilities (one line per area) · Principles (three) · Contact, with no § numbers.
- [x] All CV bullets now live in `roles.yaml` (`highlights`, or `projects` for QTX); effort counts removed ("68 of 73 work packages", ticket rounds).
- [ ] Owner reads the preview and flags wording.

### Phase 3 — Pages and responsiveness (M) — built 24 Oct 2026, awaiting preview review
- [x] `/cv/` (HTML) from `profile` (summary, `cv` block: skills, education, certifications) and `roles`; consecutive roles at one organisation share a heading. On screen it uses the logbook frame; `@media print` gives the A4 sheet (2 pages, no "I", no phone).
- [x] Phone menu: disclosure button (`aria-expanded`, `aria-controls`), sheet with numbered links, email and theme switch; Escape closes and returns focus; the page behind is `inert`; the header pins while open; inline links remain the no-JS fallback.
- [x] `verify` now covers `/cv/`, 320 px (WCAG reflow; 390 px covers 200 % zoom) and a scripted menu pass (open, inert, 44 px targets, axe with the menu open, Escape, focus return, no state leaking across navigation).
- Original scope, kept for reference:
- Home and `/work/[slug]/` exist from Phase 2; Phase 3 adds `/cv/` (HTML), the phone menu, and checks every page against the canvas.
- Phone: menu is a disclosure button (`aria-expanded`, Escape closes, focus returns to the button); 44 px minimum targets; reflow at 320 px and 200 % zoom with no sideways scroll.
- **Done when:** screens match the canvas at 390 / 768 / 1440 in both modes; full keyboard pass.

### Phase 4 — Motion and states (M) — built 24 Oct 2026; live keys pending
- [x] Contact: `src/actions/index.ts` (validate → honeypot → best-effort per-instance rate limit → Turnstile siteverify → Resend HTTP API; nothing stored). `ContactForm.astro` posts through the action in place: idle / invalid (errors under fields, focus moves to the first) / sending / sent ("Received · dd.mm · hh:mm" stamp) / failed (message kept, mailto fallback). Without JS the form posts to `/contact/` (on-demand page) which shows the result; Turnstile needs JS, so a no-JS sender is pointed to email.
- [x] Turnstile loads only when the form is near view (home JS 12.3 KB gzip without it). Outside production the action uses Cloudflare's test keys and a dry run when `RESEND_API_KEY` is missing; in production missing keys fail closed.
- [x] Figures count up (700 ms delay, 1.1 s ease-out; whole numbers only; final value in the HTML for screen readers and no-JS). Ink line on page changes slower than 150 ms.
- [x] `verify` serves `.vercel/output/static` itself (`astro preview` can't serve a build with a Vercel function) and tests the form states with a mocked action and stubbed Turnstile.
- [x] `npm audit` clean: `overrides` pin patched `zod` (in `@vercel/cli-config`) and `path-to-regexp` (in `@vercel/routing-utils`).
- [ ] Owner adds, for **Production** only: `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `RESEND_API_KEY` (optional: `CONTACT_TO`, `CONTACT_FROM`). Then a real message is sent from the production URL as the acceptance test.
- Original scope, kept for reference:
- Everything in §4 Motion and loading states.
- Contact via Astro Action (sends to oyongrm@gmail.com through Resend; nothing stored), progressively enhanced (works without JS via normal POST). Invisible Turnstile + honeypot + rate limit; errors written under the field and announced.
- **Done when:** every state on `States.dc.html` is reproducible on the preview; CLS < 0.02; reduced-motion verified.

### Phase 5 — CV (S) — built 24 Oct 2026, awaiting sign-off
- [x] `npm run cv:pdf` renders `/cv/` to `public/raymundo-oyong-cv.pdf` (A4, 2 pages, tagged, every font maps to Unicode so text copies out; name · email · page n of 2 in the footer of each page; closing line pointing to the site). It also writes `public/raymundo-oyong-cv.sha256`, a hash of the CV text.
- [x] Checks (fail the script): exactly 2 pages; no I/my/me; nothing phone-like; email present; every experience bullet starts with an allow-listed action verb. Proven to fail on a "Responsible for…" bullet.
- [x] CI runs `cv:pdf -- --check`: fails if the CV text changed since the PDF was made (more reliable than file dates, which git doesn't keep). Release order after a content change: `npm run build && npm run cv:pdf && npm run build`.
- [x] "CV (PDF)" in the site footer and a download link on `/cv/`.
- Original scope, kept for reference:
- `/cv` renders from the content collections (`roles`, work bullets flagged `cv: true`, education, certifications) with `print.css` matching `CVPage1/2.dc.html`.
- `npm run cv:pdf` renders it to `public/raymundo-oyong-cv.pdf` (A4, selectable text, fonts embedded). Run as part of every content release; CI fails if any `src/content` file is newer than the PDF.
- Automated Harvard checks (§7), plus a check that no phone number appears in the PDF. Footer "CV (PDF)" links to the file.
- **Done when:** the PDF is 2 pages, passes the checks, and you've signed off the wording.

### Phase 6 — SEO, performance, launch (M) — prepared 24 Oct 2026; launch waits for the owner
- [x] Per-page titles and descriptions; Open Graph + Twitter tags with a 1200×630 share card per page (`src/pages/og/[slug].astro` → `npm run og` → `public/og/*.png`; CI fails if stale). JSON-LD `Person` on the home page. `sitemap.xml` and `robots.txt` generated from `src/lib/pages.ts`. No RSS: the notes it was for are gone.
- [x] Redirects: `/blog` and `/blog/*` → `/` (301). `/admin*` falls through to the 404 ("No entry.").
- [x] Performance: all CSS inlined (no render-blocking requests); the two variable fonts cut to the axes and characters used (`scripts/subset-fonts.sh`, 212 KB → 76 KB); the intro paragraph no longer fades in (it is the LCP element on phones). Lighthouse on the local build, mobile, simulated slow 4G: 99–100 in all four categories on `/`, a project page, `/cv/` and `/privacy/`; CLS 0; LCP 1.7–1.8 s (budget 1.5 s not met under this harsh profile; re-measure on production).
- [x] **Launched 24 Oct 2026**: the rebuild merged to `main` (`add74fe`) and production serves it at `raymundo-oyong.vercel.app`. Original checklist:
- **Launch (owner's go-ahead):** merge the branch to `main` (production deploys from `main`), set the Vercel framework to Astro, set Deployment Protection to Standard (previews protected, production public), add `raymundo-oyong.vercel.app`, check from a logged-out browser, send a real message through the form, then remove `VITE_SUPABASE_*` and retire the legacy Supabase project.
- Original scope, kept for reference:
- Per-page title/description, OG images generated at build in the logbook style, sitemap, robots, JSON-LD `Person`, RSS.
- Redirects: `/blog/*` → `/log`, `/admin*` → 404.
- Vercel: connect the GitHub repo for a preview per PR (deploys are currently manual), set framework to Astro, add `TURNSTILE_SECRET`, `RESEND_API_KEY`, `CONTACT_TO`; remove `VITE_SUPABASE_*` and `VITE_TURNSTILE_SITE_KEY` after cutover (the new site key is `PUBLIC_TURNSTILE_SITE_KEY`).
- Domain: add the free alias `raymundo-oyong.vercel.app` if available and make it the canonical URL (sitemap, OG tags, CV). **Verify from a logged-out browser that it is public.** Vercel Authentication is on ("all except custom domains"); if the production URL asks for a login, change Deployment Protection so it covers preview deployments only. Previews stay protected.
- Retire the old Supabase tables and `send-contact-email` function after the backup is confirmed.
- Promote to production; instant rollback to `v1-legacy` is available.
- **Done when:** budgets in §8 pass on production.

## 6. Deletions (Phase 1 and 6)

`src/components/3d/*`, `src/components/admin/*`, `src/pages/admin/*`, `src/hooks/**`, `src/contexts/*`, `src/lib/generateCV.ts`, shadcn `src/components/ui/*`, `components.json`, `supabase/` (after backup), `vercel.json` SPA rewrite, `PORTFOLIO_VIBE_PROMPT.md`, `.github/prompts/*`.

## 7. CV rules (Harvard Extension School OCS guide)

- Language: specific, active, fact-based (quantified), easy to skim; strong action verbs.
- Never: "I"/personal pronouns, narrative style, picture, age or sex, references, lines starting with a date, unexplained abbreviations (spell out NDIS etc. on first use). No picture on the /cv/ web page either; `cv:pdf` fails if `pdfimages -list` finds any image in the PDF.
- Name: "Raymundo Oyong" on the site, the /cv/ page and the PDF (DESIGN_PLAN DS10).
- Always: email (the guide also asks for a phone; deliberately omitted on this public PDF, by your choice), reverse chronological order, no gaps, consistent formatting, headings in order of importance, clean PDF conversion.
- Automated checks: no `\bI\b|\bmy\b|\bme\b` in CV text; every bullet starts with a verb from an allow-list; ≤ 2 pages; text extractable from the PDF.
- Since 25 Oct 2026 (FIX_PLAN Step 3): every header reads as one line in reading order (organisation · place, then title · dates), and QTX projects are bold lead-ins inside one job, so an applicant tracking system sees one employer with its dates before the bullets. `cv:pdf` also checks the text `pdftotext` extracts: each role's header comes before its first bullet, the keywords Senior, LLM, RAG, RPA and retrieval-augmented are present, and no hyphenated compound is split at a line end. Every PDF link must be `mailto:` or public `https://`. CI installs `poppler-utils` for these checks.
- Fonts stay as Chromium embeds them (Type 3, each mapped to Unicode). Static TrueType instances for print were considered and skipped: the extraction checks show the text reads cleanly, and they would add a second font pipeline.

## 8. Quality gates (CI on every PR)

- `astro check`, ESLint, Prettier.
- **Confidentiality denylist:** build fails if content contains client or people names. The list is kept out of the repo (a `DENYLIST` CI secret, newline-separated) so the names never become public.
- **Anti-template lint:** fails on `linear-gradient`, `radial-gradient`, `box-shadow`, `backdrop-filter`, emoji in headings, and the words "passionate", "cutting-edge", "leverage", "seamless".
- Playwright: visual snapshots (home, case study, log, CV × 390/768/1440 × paper/night), reduced-motion snapshot, keyboard traversal, contact form states with a mocked action, axe-core = 0 violations.
- Lighthouse CI on the preview: ≥ 98 in all categories; home JS ≤ 15 KB gzip; LCP < 1.5 s (mobile, 4G); CLS < 0.02.

## 9. Risks

| Risk | Mitigation |
| --- | --- |
| Client confidentiality | Generic names, denylist in CI, no screenshots without blur. |
| Employer timesheet figures | Rounded only; confirmed acceptable. |
| Scroll-driven animations / View Transitions not supported everywhere | Both are enhancements; content is static and visible without them. |
| Font swap shifting layout | Archivo `optional` (never swaps late); measured fallback faces per platform for Source Serif and Plex Mono; all three preloaded. Guarded by the late-font CLS check in `verify` and by `npm run perf` (DESIGN_PLAN Step 1). |
| Margin red is AA, not AAA | Used only for errors, the "In progress" stamp and failure paths in figures (dotted and labelled, so colour is never the only cue; DESIGN_PLAN DS7); never for body text. |
| Vercel login wall on the public URL | Logged-out check in Phase 6; limit protection to previews if needed. |

## 10. Post-launch review (24 Oct 2026)

A recruiter, a hiring manager and a UI/UX designer reviewed the built site blind; an informed pass checked each finding against this plan and the source. The approved fix plan, its decisions and its step order are in [`FIX_PLAN.md`](FIX_PLAN.md).

Applied so far: Step 1 (#2): CV links, robots.txt, privacy typo, disclosure fixes. Step 2: the Senior title, the availability line, the full-name wordmark (no "Log", no "Vol. 2026"), page titles ending "— Raymundo Oyong", a plain 404, a footer that leads with contact details, hero actions (Download CV, Selected work), the employer-first contact section and form (no example placeholders; the confirmation replaces the fields after a send), and the motion change above. The phone header is laid out from the first paint (`html.js`, set in `Base.astro`), so it no longer jumps. Step 3: the CV's ATS reading order, project lead-ins, keywords in both forms (RPA, RAG), plain-English notes on the Ortigas grades, the education awards removed, and the facts answered on 25 Oct (§7 above). Step 4: the work-first home (above), three figures (3 practice systems behind one AI receptionist; 70–80% less manual SAP processing; 100+ h of HR work a month moved to a bot), plain section names that match the nav, rail labels hidden from assistive tech where a heading repeats them, the one-column layout to 900 px, no phone edge line, the stack line at every width, the scroll-up header, sentence-case stat labels and employers, blue for links only, and curly apostrophes. Step 5a: the Jayne Bandy AI case study gains an architecture figure (caller → ElevenLabs voice layer → GPT-5.5 agent → tools → practice system), a failure-path figure, How every change is evaluated, Data handling and What I built; every project page gets a byline, a skills tag row and a closing contact block, and the § numbers are gone from project pages too. Step 5b: the Ziaris case study replaces care-plan drafting (above). Step 5c: the SAP & HR case study states volume, how the savings were measured, HR's approval before every remittance, and how the bot stops for a person on an unexpected screen. Step 6: share cards lead with the name in display type (readable at feed size), an "RO" monogram in the margin, and a stack or lead-skills line in the lower area; the favicon is the same "RO" monogram beside the margin line; the margin rule is a whole 2 px so it renders the same on every screen. DESIGN_PLAN Step 12: one contact set (email, LinkedIn, GitHub, CV) closes the home page, each case study and the phone menu, and the footer drops its own copy where one sits above it; each figure links to its case study; work rows, principles and the closing ask are set larger. DESIGN_PLAN Step 16: the share cards' footer is the address alone at 22 px, /privacy/ shares the home card, and the favicon is "RO" as outlined Archivo (bold, 72% width) beside a whole-pixel margin rule, with `favicon.ico`, `apple-touch-icon.png` and `site.webmanifest` made from it.
