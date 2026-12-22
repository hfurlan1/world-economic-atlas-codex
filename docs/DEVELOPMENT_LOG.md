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

## Milestone 3 — Political regime layer

- Added a local 2025 political-regime snapshot from Our World in Data's Regimes of the World table, sourced from V-Dem v16 (2026).
- Preserved all four published labels and their reference year. The table contains 175 classified entities and two with no value; the rest of the 279-entity atlas remain unclassified where the source has no record.
- Added an independent political regime filter, combined-filter matching counts, regime map coloring and source/year display in entity profiles.
- Kept regime type separate from institutional structure; political labels are not inferred from constitutions or economic archetypes.
- Limitation: name-based source joins use a small explicit alias list. The data module exposes unmatched source names for coverage review. Structural political fields, economic system, productive structure and full economic archetype review remain future work.

## Milestone 4 — Evidence-backed economic examples

- Replaced the M49-to-colour example map with structured economic-classification records keyed by Natural Earth `NE_ID`.
- Added a provisional rationale, review date and one or more source findings to each of the specification's ten initial country examples.
- Added a secondary archetype to North Korea to represent the documented overlap with state socialism; primary archetypes still determine map colour, and filters include primary and secondary assignments.
- Country profiles now show the provisional status, rationale and source links. The UI does not describe these analytical labels as official classifications.
- Added category evidence criteria and caveats. India remains provisional because recent manufacturing growth coexists with evidence of slow structural transition; a single annual increase is not treated as proof of an industrializing trend.
- Limitation: the evidence review covers only ten examples and is not full-world archetype coverage. Statistical indicator values remain unpopulated.

## Milestone 5 — Expand provisional archetype coverage

- Expanded the source-backed review cohort from 10 to 22 countries and territories, with 33 recorded source findings.
- Added evidence spanning tourism dependence, hydrocarbon fiscal reliance, finance, advanced manufacturing, export-led industrialization, commodities and advanced services.
- Kept each assignment provisional and recorded limitations such as indirect tourism estimates, export concentration and foreign value-added exposure.
- Added a live map footer count for classified entities out of all mapped boundaries.
- Validated that all 22 Natural Earth IDs are unique, exist in the geography index and have at least one evidence record. Production build and lint passed; the browser showed `22/279 · PROVISIONAL`, and Qatar's source-backed profile rendered without console errors.
- Limitation: 257 boundaries still have no economic archetype assignment; classification is intentionally not inherited from a sovereign or regional group.

## Milestone 6 — Broaden regional archetype evidence

- Added provisional records for Fiji, Mauritius, Indonesia, Paraguay, South Africa and Denmark, bringing coverage to 28 of 279 mapped entities and 41 source findings.
- Added Pacific, African, South American and Southeast Asian examples. Denmark records both advanced services and advanced industry to reflect overlapping, evidence-backed structure.
- Preserved caveats on tourism value-added measures, South Africa's broader diversified economy and Indonesia's slow expansion of higher-productivity manufacturing.
- Data validation confirmed all 28 IDs are unique, exist in the geography index and have source evidence. Production build and lint passed; browser review confirmed `28/279 · PROVISIONAL` and the Indonesia caveat rendered without console errors.
- Limitation: 251 boundaries still have no economic archetype assignment. Records remain analytical and provisional.

## Milestone 7 — Add commodity, tourism and service cases

- Added provisional assignments for Nigeria, Angola, Kazakhstan, The Bahamas, Barbados, Argentina and Ireland. Coverage then stood at 35 of 279 entities with 53 evidence findings.
- Added several resource-export cases across Africa and Central Asia, two Caribbean tourism economies, Argentina’s agro-food export concentration and Ireland’s service-export structure.
- Recorded the Bahamas’ financial-service overlap and Ireland’s multinational accounting caveat. Nigeria’s oil revenue share was not treated as the only signal; export concentration is also documented.
- Data validation confirmed unique Natural Earth IDs, geography matches and evidence for each record. Production build and lint passed; browser review confirmed `35/279 · PROVISIONAL` and The Bahamas profile’s secondary financial-hub label and source links, with no console errors.
- Limitation: 235 boundaries still have no archetype assignment. The evidence cohort is not globally representative.

## Milestone 8 — Add evidence-backed territory profiles

- Added Puerto Rico, Bermuda, Cayman Islands, Macao and Greenland using sources that describe each entity directly, without copying its sovereign country’s assignment.
- Covered advanced manufacturing, international finance, visitor-economy scale and fisheries export concentration. Macao’s tourism label is specifically about its visitor economy; it is not described as an island state.
- Coverage then stood at 40 of 279 entities with 60 source findings. All five records remain provisional and include source years and caveats.

## Milestone 9 — Broaden commodity-export coverage

- Added Papua New Guinea, Ghana, Guyana and Zambia from direct official-source evidence across Oceania, West Africa, South America and Southern Africa.
- Distinguished general commodity-export concentration from Guyana’s unusually large oil export and fiscal role. Papua New Guinea retains agricultural and mineral/gas export dimensions; Zambia’s diversification trend is stated as a caveat.
- Coverage now stands at 44 of 279 entities with 66 source findings. All assignments remain provisional.

## Milestone 10 — Add tourism, export and industrial cases

- Added Iceland, Ethiopia and Morocco using OECD, IMF and national statistical office evidence. The three records cover a tourism-led island economy, a concentrated agricultural-and-gold export basket, and an export-oriented automotive ecosystem.
- Kept the Iceland label provisional because tourism is influential but contributes under one-tenth of GDP; the profile also records its much larger employment and service-export role.
- Coverage now stands at 47 of 279 entities with 70 source findings.

## Milestone 11 — Add an independent economic-system layer

- Added a separate economic-system dataset, taxonomy and evidence cards for Brazil, China, Cuba, Germany, Vietnam and Qatar. This dimension does not inherit an archetype or political-regime value.
- Implemented an eight-category map color layer with its own filters. Archetype, political-regime and economic-system filters stay active together, and map colors can be switched independently.
- Added system status, rationale and source links to country profiles. Current coverage is 6 of 279 entities with 8 source findings; unsupported systems remain neutral.
- Production build and lint passed. Manual browser review verified layer switching, combined filters and Qatar's sourced system profile.

## Milestone 12 — Add an independent productive-structure layer

- Added nine provisional multi-label country profiles across eight productive-structure categories, supported by 21 source findings from national statistical agencies and other public institutions.
- Added an independent map layer and category highlight. A chosen structure combines with archetype, regime and economic-system filters; profiles show all supported structure tags and their source links.
- Kept entities without reviewed evidence neutral and explained that GDP/value added, export, employment and fiscal measures are distinct signals.
- Next: add a small indicator snapshot to validate values, units, years and source links before broadening coverage.

## Milestone 13 — Add initial sourced indicators

- Added population, nominal GDP, GDP per capita, GDP growth and HDI observations for nine countries in a separate data file.
- World Bank values use the latest observation available for each series; UNDP HDI values use the 2026 Human Development Report statistical table, reference year 2025. Every card shows its own source and year.
- Unprofiled entities and unsupported values stay explicitly unavailable; no parent-country values are copied to territories.
- Production build and lint passed; browser review confirmed country values and source links.
- Limitation: this is an initial nine-country cohort, not full 279-entity indicator coverage.

## Milestone 14 — Expand indicator coverage across the map

- Expanded the indicator file to one record per each of the 279 map entities and retained the World Bank source country names alongside ISO3 joins.
- Coverage now includes 215 population, 209 nominal GDP, 209 GDP per capita, 208 GDP growth and 193 HDI observations (1,034 sourced values across 216 entities).
- Used exact HDI country-name matches plus documented aliases; discarded regional aggregates. Repeated Natural Earth codes are checked against source names. No country value is copied to its territories.
- The World Bank capture was retrieved 2026-12-21 and reports a source update date of 2026-12-16. Latest non-null observations from 2020–2025 are retained with their individual years. UNDP HDI values use reference year 2025.
- Production build and lint passed. Data validation confirmed all 279 entity IDs are unique, every available observation has year/source/link metadata, and the Brazilian Island, Gaza Strip and West Bank did not inherit another entity's population.
- Visual browser review is pending: the browser origin approval review timed out twice before permitting access to the local app.
- Next: add time-series exploration and expand the World Bank observation window when official source access permits a fresh extraction.

## Milestone 15 — Finish country map and profile interactions

- Added a country-name tooltip on map hover and enabled the expanded country profile as an accessible dialog with Escape-to-close and focus return.
- Kept the underlying map as the starting context; users can expand and collapse the profile without losing the selected entity.
- Production build, TypeScript and lint passed. Manual browser verification remains pending because the local-origin approval review timed out; the interactions have not been claimed as visually verified.
