# MosaicMind — MVP

A lightweight, Next.js-based prototype of the MosaicMind personality system. It features:
- 18-item questionnaire (6 traits × 3 items)
- Live scoring and radar visualization (Recharts)
- Local snapshots saved to localStorage for trend tracking
- Tailwind styling, deploy-ready on Vercel

## Quickstart

```bash
npm i
npm run dev
```

## Deploy on Vercel

1. Push to GitHub (or use "Import" directly).
2. In Vercel, **New Project** → import this repo.
3. Framework preset: **Next.js**. No extra build settings needed.
4. Click Deploy.

## Customize

- Edit `components/scoring.js` to change traits/questions or scoring logic.
- `components/RadarCard.js` and `components/TrendCard.js` control visuals.
- Branding and copy live in `app/page.js`.


## Shareable Profiles (No Database Needed)
- Click **Create Share Link** after answering questions.
- Your current scores are encoded into the URL (URL-safe base64).
- Send the link; anyone can view your radar and trait breakdown at `/share`.
