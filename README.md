# Shahbaz & Roselin — Luxury Digital Wedding Invitation

Production-ready Islamic wedding invitation website for **Shahbaz Alam & Kazi Roselin Munsur** (27–29 January 2027 · Bardhaman & Dhanbad).

## Tech Stack
- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **Framer Motion + GSAP + Lenis**
- **Lucide Icons**

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com) — `vercel.json` is preconfigured for Vite (`dist` output).

### GitHub Pages
1. Push to `main`.
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow builds and deploys `dist/` automatically (`vite.config.ts` uses `base: './'` for subpath compatibility).
