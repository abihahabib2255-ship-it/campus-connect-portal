# CampusConnect — Student Portal

A student hub for managing assignments, sharing notes, finding study partners, reading campus notices, and getting help from an AI study assistant.

## Tech stack

- React 18 + React Router 6 (`HashRouter` for GitHub Pages refreshes)
- Vite 6
- Tailwind CSS 3

## Local development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173/campus-connect-portal/`.

## Build

```bash
npm run build
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the app and deploys `dist/` to GitHub Pages at:

https://abihahabib2255-ship-it.github.io/campus-connect-portal/

## Project structure

- `src/pages/` — screen implementations
- `src/components/` — shared app shell and icon component
- `src/context/CampusContext.jsx` — app state with `localStorage` persistence
- `src/data/campusData.js` — seed data and helpers
- `public/images/` — local image assets
