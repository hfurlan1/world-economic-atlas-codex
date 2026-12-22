# World Economic Atlas

An interactive atlas for exploring economic systems, productive structures and development indicators. The map is the primary interface; classifications are analytical and must be documented.

## Stack

- Next.js App Router and React for the web application.
- TypeScript for country, classification and indicator data shapes.
- Tailwind CSS for the visual foundation.
- MapLibre GL JS for the interactive map.
- Recharts for future indicator charts.
- Lucide React for interface icons.
- Natural Earth 1:10m country and supplementary map-unit boundaries, stored locally as TopoJSON.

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

The current map contains 279 country and territory boundaries from Natural Earth 5.1.1. Its political-regime layer has source-backed 2025 values for 175 entities. Forty-seven economic archetype assignments have documented rationales and 70 source findings. Separate economic-system and productive-structure layers currently have six and nine provisional profiles, respectively. Productive structures use multiple sector tags per entity across eight categories. The indicator snapshot has records for all 279 boundaries, with 1,034 sourced values across 216 entities; coverage varies by indicator and unsupported values remain blank. Classification dimensions also have partial coverage, and unclassified entities remain neutral. Boundaries are simplified for web display and are not legal or survey-grade borders.

See [docs/MASTER_SPEC.md](docs/MASTER_SPEC.md), [docs/TECHNICAL_DECISIONS.md](docs/TECHNICAL_DECISIONS.md), and [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md) for project details.
