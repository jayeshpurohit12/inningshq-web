# INNINGS HQ Website (`inningshq.sbs`)

Official marketing, legal, and privacy website for **INNINGS HQ** (MSME Udyam: `UDYAM-MP-37-0079537`, Ratlam, Madhya Pradesh, India).

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Routes

- `/` — Official landing page with interactive scoreboard preview, product features, workflow, and registered business details.
- `/privacy` — Privacy Policy and Account Deletion instructions (store-agnostic).
- `/delete-account` — Redirects directly to `/privacy#account-deletion`.
- `/contact` — Direct support, privacy, and business contact details.

## Deploy on Vercel

1. Push this folder to a GitHub repo (or run `npx vercel --prod`).
2. In Vercel Project Settings → **Domains**, add `inningshq.sbs` and `www.inningshq.sbs`.
3. Add the DNS records Vercel shows inside your domain registrar (e.g. Spaceship).
4. `vercel.json` handles SPA routing, immutable caching for `/assets/*`, and security headers automatically.
