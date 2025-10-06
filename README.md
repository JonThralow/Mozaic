# MosaicMind — MVP (Shareable, Vercel-ready)

- Next.js 14 (App Router) + Tailwind
- 18-item questionnaire → live scoring
- Radar + trend charts (Recharts)
- Snapshots via localStorage
- Shareable public profiles at `/share?d=...` (URL-safe base64)
- **Prerender-safe**: `/share` is client-only with `dynamic = "force-dynamic"`

## Run
npm i
npm run dev

## Deploy
Push to GitHub → Vercel New Project → Next.js preset → Deploy.
