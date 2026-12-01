# Umar Iqbal — Portfolio

Live site: [https://www.umariqbal.in/](https://www.umariqbal.in/)

Personal portfolio and interactive project stages for Umar Iqbal, B.Tech CSE (Data Science and Big Data Analytics) student at IILM University, Greater Noida.

## Stack

- **Framework**: Next.js (App Router, static export via `output: 'export'`)
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS with self-hosted `Bricolage Grotesque` and `Newsreader`
- **Motion**: `motion` (`motion/react`) with `prefers-reduced-motion` support

## Structure

- `content/` — Typed, source-attributed data for stages, index items, timeline path, and case studies
- `src/app/` — Home page, static case studies (`/work/utter`, `/work/clipzilla`, `/work/uncertacat`, `/work/carbon`), `sitemap.ts`, `robots.ts`, `not-found.tsx`
- `src/components/` — `Hero`, interactive `stages/` (`UtterStage`, `ClipzillaStage`, `UncertaCatStage`, `CarbonStage`), `IndexSection`, `PathSection`, `AboutAndContact`, `SiteNav`
- `docs/PLAN.md` — Architecture and design plan

## Scripts

```bash
npm run dev
npm run build
npm run lint
```
