# Kathambari Kathirvel — Portfolio Website

Personal engineering portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Recharts**, showcasing verified projects, research, experience, and an ATS-friendly printable resume sourced from [github.com/kkathambari](https://github.com/kkathambari).

## Features

- **Recruiter & Developer Views:** Defaults to a clean recruiter-friendly view with portrait, highlights, and direct Resume/LinkedIn/GitHub CTAs, plus an optional **Dev View** console and interactive CLI terminal (press `` ` ``).
- **Engineering Portfolio (`/projects` & `/projects/[slug]`):** Filterable showcase of 11 documented projects with architecture explorers and audited charts (`AIVA`, `ResearchScribe v3.0`, `TestPilot AI`, `AURA`, `Regime-Adaptive GRU`, `VivaForge`, `DevBuddy`, `Digital Twin`, `Phishing Detection Extension`, `QKD BB84`, and `Health Information Chatbot`).
- **Research & Benchmarks (`/research`):** Empirical studies, benchmark results tables, repository links, and copyable BibTeX citations.
- **ATS Resume & LinkedIn Kit (`/resume`):** One-click **Print / Save PDF** export (clean white-background ATS layout via `@media print`) and a **Copy LinkedIn About** button.
- **GitHub Overview (`/github`):** Live GitHub REST API refresh layered on a verified 20-repository snapshot with language breakdown chart.
- **Contact (`/contact`):** Direct email copy, LinkedIn/GitHub links, and a `mailto:` email composer.

## Project Structure

```text
├── public/
│   └── kathambari-profile.jpg  # Profile portrait
├── src/
│   ├── app/                    # App Router pages (/, /projects, /research, /github, /resume, /contact)
│   ├── components/             # Layout, homepage sections, and UI components
│   ├── context/                # Recruiter/Dev mode & terminal state
│   └── data/portfolio.ts       # Single source of truth for all profile, project & research data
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

## Updating Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update profile details, projects, research items, experience, education, or LinkedIn copy across the entire site.
