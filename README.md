# PROTIME - Hackathon Website

This repository contains the PROTIME marketing/demo website — a React + Vite single-page site split into modular components for easy editing during the hackathon.

## Features
- Modular components in `src/components` so you can edit one component at a time.
- Three logo variants in `src/assets` (neon, gradient, 3D).
- `npm run export-svgs` script to copy SVGs into `public/assets` for export.
- Tailwind CSS setup included.

## Quick start (Windsurf / local)
1. Install dependencies:
```bash
npm install
```
2. Start dev server:
```bash
npm run dev
```
3. Export SVG assets to `public/assets`:
```bash
npm run export-svgs
```

## Project structure
```
src/
  components/   # modular components (Header, Hero, Features, etc.)
  assets/       # SVG logo sources
  App.jsx
  main.jsx
public/
  assets/       # exported SVGs (created by export-svgs)
```

## How to edit
- To update the hero, open `src/components/Hero.jsx`.
- To change the mock phone, edit `src/components/MockPhone.jsx`.
- To swap logos, replace SVGs in `src/assets` and run `npm run export-svgs`.

## Need help?
Tell me what component you want changed and I’ll update it for you.
