# Neha Prasad · Portfolio

A Next.js recreation of [neha-prasad-portfolio.vercel.app](https://neha-prasad-portfolio.vercel.app/): a warm, editorial personal site for a full-stack engineer who ships AI products and open-source PRs.

## What’s on the page

- Hero with portrait, availability, resume and social links
- Stats, about, experience, and a list of merged pull requests
- Maintainer feedback screenshots in a sideways-scrolling row
- Project cards with Live / Code links
- Recent posts on X, stack, and education
- Contact with an inline Cal.com calendar
- Light / dark theme, a 1-minute intro video, and a garden footer

Content lives in `src/data/portfolio.ts`. Colors and layout live in `src/app/globals.css`.

## Run locally

Needs Node.js 18.18+ (20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:4317](http://localhost:4317).

```bash
npm run build
npm start
```

```bash
npm run lint
```

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Schibsted Grotesk.
