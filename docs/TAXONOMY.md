# Economic Archetype Taxonomy

The ten categories and descriptions below follow the product specification. They are analytical archetypes, not official international classifications. Real economies can fit several categories at once.

| ID | Archetype | Initial map color |
| --- | --- | --- |
| state-capitalism | State capitalism | `#c98762` |
| state-socialism | State socialism | `#b66f76` |
| centralized-authoritarian | Centralized authoritarian economies | `#8b75a8` |
| tourism-island | Tourism-dependent island economies | `#74a9a0` |
| resource-rentier | Resource-rentier economies | `#c6a35e` |
| financial-trade-hub | Global financial and trade hubs | `#7392b5` |
| advanced-industrial | Advanced industrial economies | `#6e9d72` |
| commodity-agro-export | Commodity and agro-export economies | `#8d9d58` |
| emerging-industrializing | Emerging industrializing economies | `#b2859c` |
| advanced-services | Advanced service economies | `#69a5ae` |

Economic archetypes are the atlas's analytical judgements, not labels published by the cited institutions. Forty-seven entities currently have provisional assignments with a rationale, dated evidence and caveats in `src/data/economic-classifications.json`. The review cohort includes the specification's initial examples and additional cases chosen for evidence quality; it is not a representative sample of global economies. Assignments remain provisional until the owner reviews the methodology and coverage expands. Each entity may have one primary and up to two secondary archetypes. Use no classification when evidence is insufficient.

The present review uses the following evidence signals, adapted to each category rather than treated as a single scoring model:

- State capitalism: documented scale and strategic role of state-owned enterprises in commercial sectors.
- State socialism: predominant public ownership and planned economic direction, checked against current evidence of market reforms.
- Centralized authoritarian: centralized control of production/allocation and limited integration, with political evidence treated as a separate supporting dimension.
- Tourism-dependent island: tourism's contribution to output, public revenue and/or employment, interpreted in the context of island geography.
- Resource-rentier: resource revenue's role in exports or public finances, with diversification considered as a caveat.
- Financial and trade hub: cross-border finance, trade, logistics or service flows that are outsized relative to the economy.
- Advanced industrial: manufacturing scale, complexity, productivity and high-value industrial exports.
- Commodity and agro-export: concentration of exports in primary agricultural, mineral or energy goods.
- Emerging industrializing: sustained evidence of manufacturing expansion, employment and structural change; one-year output growth alone is insufficient.
- Advanced services: large and sophisticated high-value service activities; a high service share alone is not sufficient evidence of sophistication.

Evidence can support more than one category. The primary archetype is the best-supported overall fit; secondary categories record substantial overlapping structures. The current 47 records are an initial review cohort and do not imply full country coverage. Source years differ, and some indicators describe public revenue, export mix, employment or broad sector shares rather than the complete economy; each profile includes the relevant caveats.

## Political regime categories

The initial political map filter uses the four source labels from the 2025 Regimes of the World classification: closed autocracy, electoral autocracy, electoral democracy and liberal democracy. These remain separate from the product's broader political-regime and institutional-structure fields. See [DATA_SOURCES.md](DATA_SOURCES.md) for provenance, license and the exact year. A missing source value stays unclassified.

## Economic system categories

Economic systems are a separate dimension from economic archetypes and political regimes. The first six provisional profiles are in `src/data/economic-systems.json`; the map layer and its filters use eight product categories: liberal market capitalism, mixed market economy, state capitalism, social market economy, state socialism, market socialism, rentier state economy and other documented hybrid arrangements. Unassigned entities stay neutral. These labels summarize the economic order and ownership/coordination rules using constitutional, government and institutional evidence; the source wording is retained where a product label is an analytical fit rather than the entity's official term.

## Productive structure categories

Productive structure is an independent, multi-label dimension recorded in `src/data/productive-structures.json`. Current categories are agricultural, industrial, extractive, financial, tourism, technology, service-based and diversified. A country may carry several labels when the evidence supports multiple significant activities. “Diversified” is used only when sources show material activity across multiple broad sectors; it does not mean that sector shares are equal.

The map highlights one chosen structure at a time so that overlapping labels do not need an invented priority order. Other archetype, regime and economic-system filters can remain active and narrow the highlighted entities. Evidence can refer to GDP/value added, exports, employment or public revenue; each record states what its source actually measures. These signals are not interchangeable, so all nine current records remain provisional. Unreviewed entities stay neutral.
