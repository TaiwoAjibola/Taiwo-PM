# Taiwo Ajibola — Product Manager Portfolio

A Framer-tier product portfolio built with **Next.js 14 (App Router) + React 18 + TypeScript + Tailwind CSS + Framer Motion**. Fully static, SSG-generated, and deploy-ready for Vercel.

## Stack

- **Next.js 14** — routing, SSG (`/work/sabiquot`, `/work/buildos`, `/work/wdutt`), SEO metadata
- **Framer Motion** — scroll reveals, staggered hero type, rotating roles, custom cursor, page transitions, count-up metrics
- **Tailwind CSS** — design tokens & layout
- **Space Grotesk / Archivo** — served via `next/font` (no manual font requests)

## Design decisions

- **Motion-driven OLED-dark** aesthetic: near-black `#0A0A0B`, electric-lime `#D6FF3F` accent, per-project hue (`#D6FF3F` SabiQuot · `#C4B5FD` BuildOS · `#FF5C38` wdutt)
- Product-first visuals: each case card renders a stylized mini-UI (invoice builder, dashboard, focus timer) instead of static screenshots
- Case studies are structured as problem → strategy → prototype → execution → impact, with a scroll-spy contents rail, decision tables, and "keep / iterate" takeaways
- **Accessibility**: skip link, focus-visible rings, `prefers-reduced-motion` respected everywhere (cursor, marquees, reveals all disable), custom cursor only on fine pointers, escape-close + focus-managed mobile menu, semantic landmarks + `role` layouts on data tables
- **Performance**: 100% static prerender, ~87 kB shared JS, no runtime data fetching

## Local development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build + type check
npm run lint      # eslint (next/core-web-vitals)
npm run start     # serve production build
```

## Deploying to GitHub + Vercel

**1. Create the GitHub repo, then push:**

```bash
git add .
git commit -m "feat: PM portfolio — SabiQuot, BuildOS, wdutt case studies"
git branch -M main
git remote add origin https://github.com/<you>/taiwo-ajibola-portfolio.git
git push -u origin main
```

> Repo names can't contain spaces — GitHub will convert `Taiwo PM` to `Taiwo-PM` automatically.

**2. Deploy on Vercel:**

- Push to GitHub, then create a project at <https://vercel.com/new/import>
- Import the repo. Vercel auto-detects Next.js — no build settings to change
- Environment variables: none required

**3. Done.** Every push to `main` auto-deploys.

## Customizing

All case-study content lives in **`data/projects.ts`** — one typed object per project. Edit metrics, chapters, colors, and takeaways there without touching any component. Contact/link placeholders (LinkedIn/GitHub in `Footer.tsx`) are the current `https://<platform>/` defaults — replace with your real URLs.