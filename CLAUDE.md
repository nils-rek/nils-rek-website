# CLAUDE.md – Dr. Nils Rek Personal Website

## Project Overview
Personal website for Dr. Nils Rek – Senior Data Scientist at Siemens AG, speaker, and trainer in AI, Data Science, and People Analytics. Built with Vue 3 + Vite + Tailwind CSS. Language: German.

## Tech Stack
- **Vue 3** (Composition API, `<script setup>`)
- **Vite** for build tooling
- **Tailwind CSS v3** with `@tailwindcss/typography`
- **Vue Router 4** (history mode)
- **@unhead/vue** for SEO meta tags
- **lucide-vue-next** for icons
- **Self-hosted fonts** via `@fontsource` (Inter + Plus Jakarta Sans) – GDPR requirement

## Commands
- `npm run dev` – Start dev server
- `npm run build` – Production build to `dist/`
- `npm run preview` – Preview production build locally

## Architecture
- `src/pages/` – Route-level components (HomePage, ImpressumPage, DatenschutzPage)
- `src/components/sections/` – Main page sections (Hero, About, WhatIDo, Speaking, Publications)
- `src/components/ui/` – Reusable UI components
- `src/components/layout/` – Navbar and Footer
- `src/composables/` – Custom composables (useScrollSpy, useIntersectionReveal)
- `src/data/` – Static content data files

## Key Conventions
- All content is in **German**
- Dark theme: `slate-900` background, `blue-500` accent
- Font: Inter (body), Plus Jakarta Sans (headings) – always self-hosted, never use CDN fonts
- No external analytics or tracking (GDPR)
- `mailto:kontakt@nilsrek.de` as contact placeholder
- Legal pages (Impressum, Datenschutz) are lazy-loaded routes

## Deployment
- Configured for **Netlify** (`public/_redirects` for SPA routing)
- No backend, pure static site
