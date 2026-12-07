# Anjandri Foundation — Phase 1 Frontend Platform

Crafted by **Valantra Studios**.

This repository contains the complete Phase 1 frontend architecture for **Anjandri Foundation**: 21 public website routes (including individual programme detail pages), a complete interactive Donation UI preview (`/donate`), and a standalone Admin Dashboard preview (`/admin`).

> **Phase 1 Boundary Notice:** No live payment gateway, database, email sending, or real authentication is connected in Phase 1. All unverified foundation facts, metrics, registration IDs, and donor records are clearly marked as **Placeholders** or **Demonstration Data**.

---

## Setup & Run Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check and build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deploying Demo to Vercel

`vercel.json` is pre-configured with Vite build settings, SPA route rewrites (so direct visits or refreshes on `/about`, `/donate`, `/programmes/:slug`, and `/admin` work seamlessly), and immutable caching for `/images/*`.

### Option A: Instant CLI Deploy (Fastest)
```bash
npx vercel --prod
```
Sign in with your Vercel account when prompted and accept the detected settings.

### Option B: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository.
2. Import the repository at `https://vercel.com/new`.
3. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`) and applies `vercel.json`.

---

## Folder Structure

- `public/images/` — Local illustrative editorial visuals generated for Phase 1
- `src/data/` — Structured, editable content & configuration files:
  - `foundationConfig.ts` — Organisation identity, contact, registration & leadership placeholders
  - `programmes.ts` — 6 programme specs and individual detail content
  - `stories.ts` — Stories of Change, Testimonials & News Dispatches (demo samples)
  - `campaigns.ts` — Active appeal drives (demo sample figures)
  - `transparency.ts` — Statutory checklist, policies & sample fund allocation
  - `gallery.ts` — Categorised gallery media items
  - `adminDemo.ts` — Synthetic demonstration tables for `/admin`
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `PageHero`, `ProgrammeCard`, `StoryCard`, `CampaignCard`, `Modal`, `Breadcrumbs`, `PlaceholderBadge`, `ImpactStatsBand`, `CtaBand`)
- `src/pages/public/` — All 21 public pages + `NotFoundPage`
- `src/pages/admin/` — Standalone `/admin` login & dashboard preview
