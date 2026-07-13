# Family Game Finder

A responsive, privacy-friendly website that helps families find games by group size, ages, setting, time, supplies, activity, and accessibility needs.

## First-stage architecture

- React and TypeScript using the vinext site runtime
- Curated, version-controlled game data in `lib/games.ts`
- Deterministic recommendation logic in `lib/recommend.ts`
- Device-only favorites using `localStorage`
- No accounts, paid APIs, hosted databases, analytics, advertising, or billing-backed services

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Validate

```bash
npm run build
npm test
npm run lint
```

The original product plan is in `docs/DESIGN_DOCUMENT.md`.
