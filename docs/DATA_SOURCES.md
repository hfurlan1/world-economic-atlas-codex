# Data Sources

No country-level indicator values have been added yet.

| Dataset | Planned use | Reference and limitation |
| --- | --- | --- |
| Natural Earth 5.1.1 Admin 0 countries + map units | 1:10m boundaries and entity names. 258 base country features plus selected supplementary map units produce 279 entities. | [Countries GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/geojson/ne_10m_admin_0_countries.geojson); [map units GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/geojson/ne_10m_admin_0_map_units.geojson). Public-domain cartographic data. Natural Earth uses a de facto default view for disputed boundaries; these are generalized, not legal boundary determinations. |
| Regimes of the World (2025) | Political regime category for 175 entities with values in the 2025 table. Four source labels are preserved: closed autocracy, electoral autocracy, electoral democracy and liberal democracy. Palestine and Vatican have no category in the table; additional atlas territories are unclassified when not covered. | [Our World in Data table](https://ourworldindata.org/grapher/political-regime?tab=table&time=2025), using [V-Dem Dataset v16 (2026)](https://v-dem.net/data/the-v-dem-dataset/), Regimes of the World classification by Lührmann, Tannenberg and Lindberg. The source page says this series classifies regime types using expert-coded V-Dem data. V-Dem data is CC BY-SA 4.0; cite V-Dem and OWID, and preserve the share-alike terms for this derived data. |
| Economic archetype evidence | Evidence review for 47 illustrative country and territory assignments, with 70 source findings. These are analytical and provisional, not official classifications. | Country and institution sources are recorded per assignment in `src/data/economic-classifications.json`, including source URL, evidence year and a short finding. Sources include OECD, IMF, World Bank, national statistics agencies and ministries. Category criteria and caveats are in `docs/TAXONOMY.md`. The sources support the rationale but do not themselves certify an archetype; the cohort is not full geographic coverage. |
| Economic system profiles | Six provisional entity profiles across six economic-system categories, with eight direct source findings. The map layer and filter expose all eight categories; unsupported entities remain neutral. | Evidence and caveats are recorded per entity in `src/data/economic-systems.json`. Sources include national constitutions, the German Federal Government, OECD, IMF and U.S. EIA. Product taxonomy and analytical-fit caveats are in `docs/TAXONOMY.md`. |
| World Bank | Population, GDP, GDP per capita, growth, sector composition and trade | Select a reference year per observation; coverage and update timing vary. <https://data.worldbank.org/> |
| UNDP Human Development Reports | Human Development Index | Store the published reference year and methodology. <https://hdr.undp.org/data-center> |
| IMF | Macroeconomic indicators and public finance context | Distinguish estimates and forecasts from historical observations. <https://www.imf.org/en/Data> |
| UNCTAD | Trade and investment | Trade measures and reporting coverage can differ by entity. <https://unctad.org/statistics> |
| V-Dem Institute | Political regime measures | Preserve the measure and edition used; these are institutional data, distinct from project interpretation. <https://www.v-dem.net/> |

Every future quantitative observation must include its source and reference year. Every analytical country classification should include its rationale, source where possible and review date. Sources do not automatically provide the project's economic archetypes; those remain documented analytical judgments.

## Boundary preparation

`scripts/prepare-geography.mjs` combines the Natural Earth countries layer with map units for separately represented non-lease units. It excludes constituent map units already represented by a country entity, preserving the United Kingdom as one profile. Mapshaper 0.6.113 simplifies geometry with `8% keep-shapes` and writes `public/data/world-entities.topojson`; the companion index is `src/data/country-index.json`. The local preparation command and inputs are documented in the development log. These choices improve global coverage but do not make this a legal or exhaustive administrative boundary registry.

Natural Earth `SOVEREIGNT`/`SOV_A3` fields supply parent associations. The app labels them as Natural Earth associations and avoids presenting them as legal rulings. Cases such as Gaza and the West Bank require explicit source-context review before using those associations in analysis.

## Political regime snapshot

The current political layer is a local snapshot of the 2025 Regimes of the World table, from the 2026 V-Dem release and processed by Our World in Data. The four source categories are not collapsed into the specification's broader regime labels. They are regime categories only; presidential/parliamentary structure, one-party governance and military leadership require separate evidence. Values must not be carried forward to later years. The public table lists 177 entities; 175 have one of the four source categories and two show no value. The local JSON preserves those 175 labels and records the two unavailable names. Name matching to Natural Earth uses an explicit small alias list; unmatched rows are reported in code for review.

V-Dem v16 is published under CC BY-SA 4.0. The source attribution and share-alike requirement apply to this derived political data snapshot. This is separate from the atlas code and boundary dataset terms.
