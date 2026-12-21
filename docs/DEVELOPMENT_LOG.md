# Development Log

## Milestone 1 — Project foundation and map shell

- Created the Next.js App Router project with TypeScript and Tailwind CSS.
- Added MapLibre, Natural Earth world boundaries through `world-atlas`, Lucide and Recharts.
- Added the first global map, archetype filter controls, country selection panel and explicit missing-data presentation.
- Added the project specification, agent guidance and architecture, taxonomy, schema, source and design documentation.
- Current limitation: the 1:110m world layer does not provide complete territory coverage. Classification examples are provisional; four-dimension filters and real indicator data are not implemented yet.
- Visual review found horizontal boundary artifacts near the map's high-latitude/date-line regions. Verify them against a more detailed boundary source before treating map geometry as final.

## Milestone 2 — Expanded geographic coverage

- Replaced `world-atlas` 1:110m geometry with Natural Earth 5.1.1 1:10m country boundaries plus selected supplementary map units.
- Added 279 entity geometries and a searchable index keyed by Natural Earth `NE_ID`; ISO/M49 identifiers remain nullable and are not used as the sole map key.
- Added territory and special-administrative-region labels and Natural Earth source association in the geographic profile.
- Simplified geometry with Mapshaper 0.6.113 (`8% keep-shapes`) and stored it locally as TopoJSON, removing runtime map-data service dependencies.
- Limitation: Natural Earth has a de facto default view for disputed boundaries. The map is generalized and the relationship field reflects source association, not legal status. Sensitive cases need review. Economic classifications and indicators remain provisional or unavailable.

### Preparation commands

```bash
node scripts/prepare-geography.mjs countries.geojson map-units.geojson combined.geojson src/data/country-index.json
npx --yes mapshaper@0.6.113 combined.geojson -simplify 8% keep-shapes -o format=topojson force public/data/world-entities.topojson
```

## Next milestone

Add a first reviewed, source-backed classification set and expose the three specified classification dimensions as independent map layers. Keep the 279-entity geographic index as the join foundation; populate indicators only after source/year records are designed.
