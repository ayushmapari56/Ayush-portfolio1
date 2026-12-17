# Creative Freelancer Portfolio ("Flex, not a portfolio")

A single-page, scroll-and-click portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scrolling.

## Features
- **Dual Theme + Pull-Cord Toggle**: Swinging top-right pull-cord toggles between **Dark** (`#0f1419` vignette) and **Light** (`#f3f2ee`) themes with `localStorage` persistence.
- **Persistent HUD**: Centered navigation bar, live visitor local time pill (`Local time HH:MMpm | DD Month, YYYY`), and bottom-right scroll-to-top button.
- **Hero Section**: Spiral-bound auto-flipping role card, toggle-styled primary CTA, cut-out portrait (`next/image`), and interactive `"My ability card"` skills modal.
- **Interactive 3D Doors**: 4 tall arched ribbed doors with brass handles and sticky notes. Hover to peek at the 5-item service list; click for a cinematic camera push-in portal transition.
- **Sticky Stacked-Card Service Showcases**: URL-synced (`?service=...`) showcase views for Web Development, App Development, UI/UX Design, Graphic Design, and Photography, with realistic iPhone and browser/canvas mockups and a fixed `"← Back to the doors"` pill.
- **My Story Timeline**: Sticky glowing year & progress indicator synced to scroll via `IntersectionObserver`.
- **Contact & 4-Column Footer**: Glass contact panel with email pill + inline confirmation (`mailto:` fallback) and 4-column footer.

## Customizing Content
All personal placeholders (`[YOUR NAME]`, `[YOUR EMAIL]`, `[YOUR PHOTO]`, `[Role 1]`–`[Role 3]`, `B.Tech [YOUR DEGREE]`), projects, and timeline entries live in a single file:

- `src/data/content.ts`
- Replace `public/images/portrait-placeholder.svg` with your transparent PNG portrait and update `person.photoSrc` in `src/data/content.ts`.

## Local Development

```bash
npm install
npm run dev
```

> **Windows PowerShell tip:** If `npm run dev` is blocked by PowerShell execution policy (`npm.ps1`), run `npm.cmd run dev`.

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.
