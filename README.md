# Raymundo Oyong — portfolio

Personal site and CV of Raymundo Oyong, AI and automation engineer.

**Status: live.** The site leads with the work and what it proves: four project pages, the experience behind them, a capabilities grid, a few working principles, and a CV generated from the same content. Its look is Voiceprint: a near-black ground lit by coral and cyan, glass panels, animated pictures of each project, and a headline that behaves like a voice.

- The current design direction and its steps: [`docs/VOICEPRINT.md`](docs/VOICEPRINT.md)
- The original rebuild plan, phases and decisions: [`docs/REDESIGN_PLAN.md`](docs/REDESIGN_PLAN.md)
- Approved designs (snapshots of the design canvas): [`docs/design/`](docs/design/)
- How the content is written: [`docs/content/WRITING.md`](docs/content/WRITING.md)

## Stack (target)

Astro 7 (Node ≥ 22.23.4), static output on Vercel; content as Markdown in the repo; one server action for the contact form (Cloudflare Turnstile + Resend). No client framework, no database.

## Rollback

The legacy site is `main` at `148b5c7`; the last legacy production deployment on Vercel is `dpl_C2agw125ypRfqUV7HBzHkboPYyuz`. Use Vercel's Instant Rollback to return to it.

## Commands

```sh
npm install
npm run dev            # local dev server
npm run build          # static build into dist/
npm run check          # type check
npm run lint:design    # fail on colours or type sizes outside the tokens, and on buzzwords
npm run lint:denylist  # fail on confidential names (DENYLIST env var)
npm run astryx:theme   # after changing src/design/tokens.ts: rebuild the Astryx theme (src/themes/voiceprint); --check only compares
npm run verify         # after build: axe + layout checks + screenshots: npm run verify -- ./shots
npm run cv:pdf         # after build: render public/raymundo-oyong-cv.pdf, then build again to ship it
npm run og             # after build: render the share images into public/og, then build again
./scripts/subset-fonts.sh  # re-cut the two variable fonts (needs: pip install fonttools brotli)
```
