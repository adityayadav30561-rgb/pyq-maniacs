# Ace Defence

A gamified, CAPF-themed practice website for CAPF AC Paper 1: PYQs as MCQs, sectional
and full-length mock tests, 1v1 duels, squad chat and a 13-rank promotion ladder from
Constable to Director General. See [PLAN.md](PLAN.md) for the phases.

**Status: phase 1 (design and front end).** No login or server yet: progress is saved in
the browser. Questions are sample questions, labelled as such on screen.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/, host it anywhere
```

The site uses hash URLs (`/#/hq`), so `dist/` works on any static host with no server config.

## Screens

| Route | Screen |
|---|---|
| `/` | Ace Defence home page (GSAP): hero, mentor, batches, why us, results, testimonials, free practice, FAQ. Content in `src/data/site.ts`; items marked `placeholder` need real details. |
| `/enlist` | Call sign, emblem, force (BSF, CRPF, ITBP, SSB, CISF), oath |
| `/hq` | Rank and XP, streak, daily orders, launch tiles, leaderboard, subject mastery, demo controls |
| `/pyq`, `/pyq/practice` | PYQ Arsenal by subject or year; practice with instant explanations and combos |
| `/tests`, `/test/:id`, `/debrief/:id` | Mock tests in exam mode (timer, palette, review, negative marking) and the debrief |
| `/duel` | Matchmaking radar, VS screen, 10-round race, result |
| `/squad` | Group chat with channels |
| `/ranks` | 13-rank ladder with insignia per force, leaderboard |
| `/library` | Course PDFs by subject, free or locked |
| `/lab` | Design lab: every character mood and insignia on one page |
| `/lab/home` | Home-page lab: each section drawn three ways (A, B, C); `PICK` in `src/pages/Home.tsx` chooses the one shown |

**Demo controls** (bottom of HQ): add XP, trigger a promotion, switch between
"enrolled student" and "visitor" to see locked content, reset progress.

## Where things live

```
src/data/questions.ts   question bank (sample; replace with real PYQs)
src/data/content.ts     tests, marking scheme, library entries
src/data/ranks.ts       the 13 ranks, XP thresholds, perks
src/data/people.ts      demo aspirants, chat channels, simulated replies
src/store/game.ts       game engines: XP, promotion, streak, daily orders, duels
src/components/insignia ported from the appdevelopment repo (insignia, stars, emblem)
src/components/guide    Ustaad and Cadet Chhotu, and the guided tours
src/pages/              one file per screen
```

Every question, test and PDF has `access: 'free' | 'enrolled'`. Phase 2 swaps the
"viewing as" demo switch for a real login checked against the enrolled email list.

## Notes

- **The emblem device** on DC and higher ranks comes from the `appdevelopment` repo, which
  notes it was traced from client artwork. The State Emblem of India (Prohibition of
  Improper Use) Act, 2005 restricts its use: confirm before launch, or swap the `Emblem`
  in `src/components/insignia/Insignia.tsx` for another device.
- Duel opponents and squad-mates are simulated in phase 1 and labelled as such.
