# Data Schema

Geographic entities are indexed in `src/data/country-index.json`; their geometry is in `public/data/world-entities.topojson`. Natural Earth `NE_ID` is the stable join key because ISO and M49 identifiers can be missing, duplicated or inherited. M49 remains useful for statistical joins where an entity has its own valid code. `src/types/atlas.ts` holds the application classification and indicator types.

The index includes `kind`, source-reported names/type, ISO/M49 identifiers and `parentId`. A null code means the source has no distinct code for that entity; do not copy a parent's code into an independent statistical record. `parentId` records Natural Earth's source association and is not a legal sovereignty judgment.

## Political regime snapshot

`src/data/political-regime-2025.json` stores the 2025 Regimes of the World labels with dataset year/source metadata. `src/data/political-regime.ts` joins source names to Natural Earth IDs using normalized display names and an explicit alias table. Unmatched source names are exposed for verification; entities with no source value stay unclassified. The UI and map use the original four source labels and retain the 2025 reference year. This field is separate from institutional structure and the economic archetypes.

## Economic archetype record

`src/data/economic-classifications.json` is keyed by Natural Earth `entityId`. Each record stores one `primaryArchetype`, zero to two `secondaryArchetypes`, `status`, `reviewedOn`, a concise rationale and source evidence. Each evidence item has a source name, URL, reference year (or `null` when the source does not specify one) and a short factual finding. The status remains provisional because archetypes are the atlas's synthesis rather than an official source category. The map colors by the primary category; filters match both primary and secondary categories.

## Productive structure record

`src/data/productive-structures.json` is also keyed by Natural Earth `entityId`. Each provisional record has a `structures` array, rationale, review date and evidence items. Every evidence item identifies the structure it supports and records source, reference year, URL and a short finding. Multiple labels are allowed; the map highlights a selected label and the country panel displays all assigned labels. These records are separate from archetypes, political regimes and economic systems.

## Country profile

- `id`: stable project identifier (planned profile key; map entities currently use Natural Earth `NE_ID`).
- `m49`, `iso2`, `iso3`: geographic and statistical identifiers when available.
- `name`: display name.
- `kind`: sovereign state, dependent territory, special administrative region or other entity.
- `parentId`: project identifier for a territory's sovereign state.
- `primaryArchetype`: one archetype ID or `null`.
- `secondaryArchetypes`: zero to two archetype IDs.
- Political and economic classifications: separate fields, not inferred from constitutional structure.
- `classificationStatus`: verified, estimate, historical, unavailable or provisional.
- `indicators`: individual observations with value, unit, year, source and status.

## Missing values

`src/data/country-indicators.json` stores observations by Natural Earth `entityId`, separate from classification records. Each record has five indicator slots with value, unit, reference year, source, source URL and status; it also retains the country name as written by each source. The current file includes all 279 map entities, but some or all values may be unavailable. World Bank observations match by ISO3, with repeated Natural Earth codes resolved against the World Bank country name. UNDP records match exact names or a documented alias. Values are not copied to map units that lack a direct source match.

Use `null` with `status: "unavailable"` when there is no supported value. Never fill a gap with a guess or silently use a different year. Natural Earth includes contested and indeterminate entities; its default de facto view must be disclosed wherever those relationships matter.
