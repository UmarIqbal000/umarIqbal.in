# Redesign Plan — umariqbal.in

## 1. Reference Audit

| Reference | Lesson Borrowed |
|---|---|
| `piyushgarg.dev` | Narrow single-column light editorial layout with generous whitespace and proof right below the hero before pacing into products. |
| `manuarora.in` | Conversational bio with inline links, dated numbers, and a clear path to work together. |
| `miraya.tech` | Ultra-focused hierarchy where one interactive focal point commands attention without competing cards. |
| `figma.com/community/file/1103832220155964386` | Tight spacing and scannable hierarchy between intro, stats, and work. |
| `figma.com/community/file/1315621574560331418` | Asymmetric hero balance where headline, intro, and portrait share the first screen cleanly. |

## 2. Art Direction & Tokens

- **Theme**: Single light theme, no toggle.
  - `--mist`: `#E9EEF3` (page background)
  - `--white`: `#FFFFFF` (stage surfaces)
  - `--ink`: `#0D1B2A` (headlines, primary text)
  - `--slate`: `#465568` (secondary text)
  - `--cobalt`: `#1D3FD8` (site accent: links, primary CTA, focus ring, dictation cursor)
  - Clipzilla stage palette: paper `#F1EAD8`, ink `#18140F`, rust `#C1502E`, moss `#2F4B3C`
- **Typography**:
  - `Bricolage Grotesque` (variable) for headlines, nav, controls
  - `Newsreader` (variable) for body copy and case studies
  - Self-hosted via `@fontsource-variable/bricolage-grotesque` and `@fontsource-variable/newsreader`
  - Fluid `clamp()` scale, minimum `14px` anywhere, sentence case everywhere.
- **Layout**: 12-column grid, max width `1280px`, left-aligned, `160px` desktop / `88px` mobile section spacing, `24px` stage radius, `999px` button radius, `0` list row radius.

## 3. Technical Architecture

- **Framework**: Next.js (App Router, latest stable), TypeScript `strict: true`, Tailwind CSS, `output: 'export'` for full static pre-rendering of `/`, `/work/utter`, `/work/clipzilla`, `/work/uncertacat`, `/work/carbon`, and `/404`.
- **Animation**: `motion` (`motion/react`) + CSS, `prefers-reduced-motion` respected globally, off-screen animations paused, demos lazy-loaded via `IntersectionObserver` / `next/dynamic`.
- **Assets**: All kept images converted to WebP/AVIF <= 200 KB with explicit dimensions. Unused `public/` files, unused deps (`three`, `ogl`, `lenis`), and legacy components removed in Phase 5.
- **SEO & Accessibility**: Canonical `https://www.umariqbal.in/`, Open Graph image, Person JSON-LD structured data, `sitemap.ts`, `robots.ts`, skip link, 44px minimum touch targets, full keyboard navigation.

## 4. Source-Verified Content Corrections

- Utter stack: `Tauri 2, Rust, Whisper` (not Next.js/TypeScript).
- Carbon-aware LLM scheduling status: `Manuscript` (prepared for submission, not published/peer-reviewed).
- Fake news detection: `Self-published on ResearchGate` (DOI `10.13140/RG.2.2.25770.27844`), `98.63%` accuracy applies only to Fake News.
- UTokyo GCI World 2026: `GCI World student` (`Sep to Dec 2026`, online course).
- Google Cloud: `18 Google Cloud skill badges` and `Rank 1, Skill Boost Silver League`.
- Harvard: `CS50 certificates` (CS50x, CS50P, CS50AI).
- Aspire Leaders Program: `Mar to May 2025`, `one of 5,500 graduates; 25,000+ applicants`.
- Missing assets/facts noted: `public/portrait-real.jpg` not present (using optimized `Gemini_Generated_Image_7mgti7mgti7mgti7.png`); `iilm-gn.acm.org` and `ilpedia.com` screenshots not in `public/`.
