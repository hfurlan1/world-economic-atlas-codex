# Data Schema

Source types live in `src/types/atlas.ts`. Geographic geometry is separate from country profile data and is joined by the ISO 3166-1 numeric identifier (M49) where possible.

## Country profile

- `id`: stable project identifier.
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

Use `null` with `status: "unavailable"` when there is no supported value. Never fill a gap with a guess or silently use a different year.
