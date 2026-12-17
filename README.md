# Nashib P — Developer Portfolio

Personal portfolio for **Nashib P**, first-year BCA Full Stack Development (Work Integrated Program) student at JAIN University, Kochi.

Built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Type-Check & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Edit Portfolio Content

All personal details, projects, skills, track record milestones, awards, hackathons, gallery captions, and the 12-agent definitions live in one file:

- `src/data/portfolioData.ts`

Update any field there without touching UI components.

### Common Updates
- **New Projects**: Add entries to `portfolioData.work.projects` (or replace the `coming-soon` placeholder entry).
- **Additional Hackathons**: Replace `other-hackathons-placeholder` in `portfolioData.awardsAndHackathons.hackathons`.
- **How I Work & Quote**: Update `portfolioData.about.howIWork` and `portfolioData.about.quoteCard`.
- **Counters**: Update `portfolioData.hero.metrics`, `portfolioData.work.counters`, and `portfolioData.trackRecord.bigNumber`.

## Replace Images

Put your image files in `public/images/`:

- `public/images/profile-cutout.png` — Hero portrait (cut-out, monochrome with subtle crimson suit tint)
- `public/images/nss.jpg` — NSS Certificate (2026), then set `isPlaceholder: false` in `portfolioData.ts`
- `public/images/bsg.jpg` — Bharat Scouts & Guides Rajya Puraskar Award (2024), then set `isPlaceholder: false` in `portfolioData.ts`
- `public/images/gallery-1.jpg` to `public/images/gallery-5.jpg` — Gallery photos (`gallery-1.jpg` is already active; upload `gallery-2.jpg`–`gallery-5.jpg` and set `isPlaceholder: false` in `portfolioData.ts`)

Recommended sizes: keep images under 400 KB (`.jpg` or `.webp` / compressed `.png`) for fast mobile load times.

## Deploy to Vercel or Netlify

### Option A: Vercel (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repo.
3. Framework Preset: **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**. Every push to `main` automatically redeploys.

Or via CLI:
```bash
npm i -g vercel
vercel --prod
```

### Option B: Netlify
1. Push this repository to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Build command: `npm run build` · Publish directory: `dist`.
4. Click **Deploy site**.

Or via CLI:
```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```
