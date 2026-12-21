# World Economic Atlas

An interactive atlas for exploring economic systems, productive structures and development indicators. The map is the primary interface; classifications are analytical and must be documented.

## Stack

- Next.js App Router and React for the web application.
- TypeScript for country, classification and indicator data shapes.
- Tailwind CSS for the visual foundation.
- MapLibre GL JS for the interactive map.
- Recharts for future indicator charts.
- Lucide React for interface icons.
- Natural Earth country boundaries distributed in the `world-atlas` package.

## Requirements

- Node.js 20.9 or newer.
- npm 10 or newer.

## Local development

From the project directory, run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser. The development server watches source files and refreshes the page while you work.

## Production build

```bash
npm run build
npm start
```

The build step prepares the production version; `npm start` serves that build locally. Vercel can deploy the project from the connected GitHub repository without a custom server.

## Current scope

The first milestone provides the map experience and project structure. The included generalized world boundaries are not a complete territory dataset. A few archetype examples shown on the map come from the product specification and are explicitly provisional. Country indicators remain blank until source-backed records are added.

See [docs/MASTER_SPEC.md](docs/MASTER_SPEC.md), [docs/TECHNICAL_DECISIONS.md](docs/TECHNICAL_DECISIONS.md), and [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md) for project details.
