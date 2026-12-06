# Kinetic Gym — sample template

A gym website rebuilt as a real Next.js app with its own design system.

## Design system
- **Type:** Anton for display (uppercase, tight), Inter for body, Cairo for Arabic.
- **Palette:** near-black `#0c0c0c`, bone `#f4f1ea`, acid lime `#d8ff3e`. No gradients; the only gradient is the hero scrim over the photo.
- **Shape:** square corners (2px radius), 1px hairline rules, heavy 2px borders on cards and primary buttons.
- **Motion:** grayscale photos that colourise on hover; nothing else moves.
- **Rhythm:** full-bleed photo hero with outlined second line, black stats band, 4-up program tiles, tabbed timetable, 3-up plans with one lime featured card, coach portraits, lime CTA band.

## Stack
- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript, no UI library.
- `/en` and `/ar` are real routes; RTL is handled with logical properties (`margin-inline`, `border-inline-start`).
- Theme: light/dark via a `dark` class on `<html>`, persisted in `localStorage` under `kinetic-theme`, `?theme=dark` supported for screenshots.
- Static-exportable: `NEXT_OUTPUT=export npx next build` (no server actions, no dynamic APIs).
- Fonts loaded from Google Fonts at runtime; images are local files under `public/img`.

## Pages
`/en` and `/ar` for: home, programs, programs/[slug] (4 programs), plans (+ comparison table + FAQ), schedule, coaches, join, contact, credits.

## Local
```
npm install
npm run dev
npm run build
```

## Content
All copy lives in `lib/content.ts` (bilingual `{ en, ar }` pairs). Names, prices, coaches and reviews are fictional; photos are openly licensed (Pexels / Unsplash) and typefaces are SIL OFL.
