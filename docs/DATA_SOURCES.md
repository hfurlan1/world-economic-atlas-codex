# Data Sources

No country-level indicator values have been added yet.

| Dataset | Planned use | Reference and limitation |
| --- | --- | --- |
| Natural Earth 5.1.1 Admin 0 countries + map units | 1:10m boundaries and entity names. 258 base country features plus selected supplementary map units produce 279 entities. | [Countries GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/geojson/ne_10m_admin_0_countries.geojson); [map units GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/geojson/ne_10m_admin_0_map_units.geojson). Public-domain cartographic data. Natural Earth uses a de facto default view for disputed boundaries; these are generalized, not legal boundary determinations. |
| World Bank | Population, GDP, GDP per capita, growth, sector composition and trade | Select a reference year per observation; coverage and update timing vary. <https://data.worldbank.org/> |
| UNDP Human Development Reports | Human Development Index | Store the published reference year and methodology. <https://hdr.undp.org/data-center> |
| IMF | Macroeconomic indicators and public finance context | Distinguish estimates and forecasts from historical observations. <https://www.imf.org/en/Data> |
| UNCTAD | Trade and investment | Trade measures and reporting coverage can differ by entity. <https://unctad.org/statistics> |
| V-Dem Institute | Political regime measures | Preserve the measure and edition used; these are institutional data, distinct from project interpretation. <https://www.v-dem.net/> |

Every future quantitative observation must include its source and reference year. Every analytical country classification should include its rationale, source where possible and review date. Sources do not automatically provide the project's economic archetypes; those remain documented analytical judgments.

## Boundary preparation

`scripts/prepare-geography.mjs` combines the Natural Earth countries layer with map units for separately represented non-lease units. It excludes constituent map units already represented by a country entity, preserving the United Kingdom as one profile. Mapshaper 0.6.113 simplifies geometry with `8% keep-shapes` and writes `public/data/world-entities.topojson`; the companion index is `src/data/country-index.json`. The local preparation command and inputs are documented in the development log. These choices improve global coverage but do not make this a legal or exhaustive administrative boundary registry.

Natural Earth `SOVEREIGNT`/`SOV_A3` fields supply parent associations. The app labels them as Natural Earth associations and avoids presenting them as legal rulings. Cases such as Gaza and the West Bank require explicit source-context review before using those associations in analysis.
