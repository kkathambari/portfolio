# Kathambari Kathirvel — AI/ML Engineer Portfolio

Live site: **[https://kathambari-portfolio.vercel.app](https://kathambari-portfolio.vercel.app)**

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Recharts**, showcasing verified AI/ML systems, research benchmarks, experience, and an ATS-friendly resume sourced from [github.com/kkathambari](https://github.com/kkathambari).

## Features

- **AI/ML Positioning:** Leads with flagship systems **AIVA**, **TestPilot AI**, and **ResearchScribe v3.0**, alongside research benchmarks (`Regime-Adaptive GRU`, `AURA`, `VivaForge`, and more).
- **Recruiter & Developer Views:** Defaults to a clean, frosted-glass recruiter view with optimized WebP portrait and direct CTAs, plus an optional **Dev View** console and interactive CLI terminal (press `` ` ``).
- **Modular Data Layer:** Split across lightweight files (`profile.ts`, `projects-summary.ts`, `projects-detail.ts`, `research.ts`, `github.ts`) so full case studies only load on `/projects/[slug]`.
- **Static & Printable Resume (`/resume`):** Links directly to `/Kathambari_Kathirvel_Resume.pdf` (with fallback notice if not yet added to `public/`), supports one-click **Print / Save PDF** export, and includes a **Copy LinkedIn About** button.
- **SEO & Social Preview Cards:** Complete `metadataBase`, Open Graph, and Twitter card metadata plus a dynamic `src/app/opengraph-image.tsx` preview card via `next/og`.
- **Motion & Accessibility:** GPU-composited animations with full `prefers-reduced-motion` support across CSS and Framer Motion (`<MotionConfig reducedMotion="user">`).

## Project Structure

```text
├── public/
│   ├── kathambari-profile.webp          # Optimized portrait (~68 KB)
│   ├── Kathambari_Kathirvel_Resume.pdf  # 1-page ATS-friendly resume PDF
│   └── certificates/                    # Verified PDFs & MSME diploma image
├── src/
│   ├── app/
│   │   ├── opengraph-image.tsx     # Dynamic OG / Twitter preview card (1200×630)
│   │   ├── projects/[slug]/        # Server-rendered route loading only 1 case study
│   │   └── ...                     # /, /projects, /research, /github, /resume, /contact
│   ├── components/                 # layout, sections, projects, ui
│   ├── context/ModeContext.tsx     # Recruiter/Dev mode, terminal state & MotionConfig
│   └── data/
│       ├── profile.ts              # Bio, skills, experience, education, LinkedIn copy
│       ├── projects-summary.ts     # Lightweight card metadata for home & /projects
│       ├── projects-detail.ts      # Full case studies (server route only)
│       ├── research.ts             # Manuscripts, studies & BibTeX
│       └── github.ts               # Verified 20-repo snapshot & language breakdown
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Verify

```bash
npx tsc --noEmit
npm run lint
npm run build
```
