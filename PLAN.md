# PYQ Maniacs: plan

A gamified, CAPF-themed practice website for CAPF AC Paper 1 students. Classplus keeps
the video course for now. This site hosts what Classplus can't: PYQs as MCQs, sectional
and full-length tests, and the course PDFs, wrapped in a game where every question
answered moves you up the CAPF ranks.

## Phases

| Phase | What | Status |
|---|---|---|
| 1. Design and front end | Every screen, the game engines, the guide characters, sample content. Runs with no server: progress is saved in the browser. | **Built** |
| 2. Access control | Login, and a list of enrolled students' email IDs that you provide. Each item is already tagged `free` or `enrolled`, so this is a switch, not a rebuild. | Later |
| 3. Live multiplayer | Real duels against other students and a real squad chat, on a small realtime server (e.g. Supabase Realtime). Phase 1 uses training opponents and simulated squad-mates behind the same interface. | Later |
| 4. Your content | Real PYQs (year-tagged), real tests and PDFs, loaded from files you or your faculty edit. | Later |

## Look and feel

- **Theme:** light and calm. Warm paper background, white tiles, olive-green bands for the
  key sections, brass only for XP and rewards. No background grids, floating decoration or
  tickers: every screen should make the next step obvious and keep attention on the questions.
- **Type:** Archivo (wide, heavy) for headings and labels, Public Sans for reading.
- **Motion with restraint:** tactile buttons, tiles that lift on hover, XP pop-ups, a shake
  on a wrong answer, confetti and a medal drop on promotion, a radar sweep in matchmaking.
- **Guide characters (original):** *Ustaad*, a burly drill instructor with a walrus moustache and a starred helmet, and
  *Cadet Chhotu*, an eager recruit. They greet first-time visitors, walk them through the
  site, cheer correct answers and react to results. Animated SVG: blinking, bobbing,
  waving, saluting. A tour runs on the first visit and can be replayed.
- **Assets from `appdevelopment`:** only the rank insignia and stars (the shoulder boards,
  sleeve chevrons, faceted stars and the emblem device), ported from React Native SVG to
  web SVG. Everything else is new.
- Works on phone and desktop; respects "reduce motion".

## Screens

1. **Landing** (`/`): animated hero with the guides, the rank ladder rising, feature tour
   (PYQ arsenal, tests, duel, squad, promotions, library), "Enlist" button.
2. **Enlist** (`/enlist`): pick a call sign and your target force (BSF, CRPF, ITBP, SSB,
   CISF). No login yet, saved in the browser.
3. **HQ** (`/hq`): your rank and insignia, XP bar to the next promotion, streak, daily
   orders (missions), quick launch tiles, weekly leaderboard.
4. **PYQ Arsenal** (`/pyq`): browse by subject or by year, then practise: one question at
   a time, instant answer and explanation, XP, combo multiplier.
5. **Test Range** (`/tests`): sectional and full-length tests in exam mode (timer,
   question palette, mark for review, negative marking), then a **debrief** with score,
   accuracy, subject breakdown, XP and answer review.
6. **Duel Arena** (`/duel`): matchmaking radar, 1v1 race over 10 questions with live score
   bars, result with XP.
7. **Squad Comms** (`/squad`): group chat with channels (#general, #doubts, #current-affairs,
   #motivation). Simulated squad-mates for now.
8. **Promotion Board** (`/ranks`): all 13 ranks, Constable to DG, with insignia, XP
   thresholds and perks; leaderboard.
9. **Promotion ceremony**: full-screen moment when you cross a threshold.
10. **Intel Library** (`/library`): course PDFs by subject, free or locked.

## Game engines

- **XP:** +10 per correct practice answer, multiplied by the combo (x1.5 at 3 in a row,
  x2 at 5). Tests: +2 XP per mark. Duel: +50 win, +20 draw, +10 loss. Daily orders pay bonuses.
- **Promotion:** 13 ranks by XP. Crossing a threshold queues the ceremony.
- **Streak:** days in a row with at least one question answered.
- **Daily orders:** three missions a day (e.g. answer 10 PYQs, win a duel, score 60% in a test).
- **Duel opponent:** accuracy and speed scale with your rank, so it stays a fair fight.

## Exam pattern (CAPF AC Paper 1)

125 MCQs, 250 marks, 2 hours, +2 for correct, one third of that (0.66) off for wrong.
Subjects: General Mental Ability, General Science, Current Events, Indian Polity and
Economy, History of India, Indian and World Geography. The demo's full-length test is
shorter but uses the same marking.

## Tech

Vite + React + TypeScript, React Router, Framer Motion for animation, Zustand (saved to
localStorage) for game state. Static site: hostable anywhere (Netlify, Vercel, GitHub Pages).
Content lives in `src/data/` as plain data files.

## Content note

All questions in this build are **sample questions** written for the demo and marked as
such on screen. Year tags on them are placeholders until the real PYQs are loaded.
