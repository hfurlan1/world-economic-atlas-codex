# Technical Decisions

## Initial application structure

**Decision:** Use Next.js App Router, React and TypeScript, with a client-side MapLibre component loaded dynamically.

**Why:** The map needs browser APIs and interactive state. Loading it only in the browser keeps those details out of the server-rendered route. The rest of the application can remain a normal Next.js page.

**Alternatives considered:** A plain React/Vite app would also support the map, but the product specification names Next.js and Vercel. A server-rendered map component is not appropriate because WebGL needs a browser.

## Geographic data and entity index

**Decision:** Bundle Natural Earth 5.1.1 1:10m Admin 0 country boundaries and supplement them with separate map units not already represented. The current prepared layer has 279 entities. Keep the simplified geometry in TopoJSON and a compact searchable entity index in JSON, joined by Natural Earth `NE_ID`.

**Why:** It represents more islands and territories than the former 1:110m package while avoiding a paid map service or runtime tile-server dependency. Stable Natural Earth IDs support selection even when ISO or M49 codes are absent or inherited from a parent.

**Tradeoffs:** The 1:10m source remains cartographically generalized, and 8% keep-shapes simplification is applied for browser performance. Natural Earth documents a de facto default view for disputed boundaries. Parent relationships and labels in this interface describe Natural Earth's source associations, not a legal determination. Review these cases before publishing political or sovereignty analysis.

**Alternatives considered:** The old `world-atlas` package is much lighter but omits many separate territories. External hosted tiles would add network and service dependencies. Natural Earth map units alone split some constituent units that the atlas should keep together, such as the United Kingdom, so they are only used as supplements.

## Data integrity

**Decision:** Keep statistical values unavailable until a record includes its value, unit, reference year, source and status. Keep economic archetypes provisional even when evidence is documented, because the archetypes are the atlas's synthesis and not an institution's published labels. Store each archetype record by Natural Earth `NE_ID` with one primary, up to two secondary categories, a rationale, review date and source evidence.

**Why:** A blank value is more trustworthy than a plausible-looking invented value. Analytical categories also need a rationale and review source.

**Tradeoff:** A 47-entity evidence cohort improves explainability but leaves most of the map without an economic archetype. The map reports this coverage directly. Unclassified entities remain neutral instead of inheriting a category from a broad country grouping.

## Independent economic-system layer

**Decision:** Store economic-system profiles separately from economic archetypes and V-Dem regimes, with their own taxonomy, evidence and coverage. Use the same MapLibre boundary layer and switch its fill-color expression according to the selected map layer.

**Why:** The specification treats archetype, regime and economic system as independent dimensions. A single shared boundary source avoids duplicate geometry while independent datasets prevent one classification from being inferred from another.

**Tradeoff:** The six initial system profiles provide partial coverage. Unclassified entities use the neutral map color; the UI shows coverage and keeps filter selections combinable across dimensions.

## Multi-label productive structure layer

**Decision:** Store productive structures as a separate dataset that can assign several sector labels to one entity. Selecting a category highlights matching entities while keeping filters from the other dimensions combinable.

**Why:** Countries commonly have meaningful production in several sectors. A single “primary structure” would imply a ranking the evidence does not always establish, especially when source measures range across value added, exports, employment and public revenue.

**Tradeoff:** The map highlights one productive category at a time for legibility, while country profiles show all assigned categories. Nine provisional profiles provide a first evidence cohort, not full coverage.

## Initial indicator snapshot

**Decision:** Keep quantitative observations in a dataset separate from classification records. Store the value, unit, source, source URL, reference year and status for each indicator. Display the latest observation available from each source, with its own year.

**Why:** National series do not always update in the same year, and the atlas should disclose each observation's year instead of implying a shared vintage. This first nine-country cohort demonstrates the data flow before geographic coverage expands.

**Tradeoff:** Latest non-null observations within the 2020–2025 query window improve freshness but can differ in reference year across indicators. The UI shows a year on each value. Territories without an independent source record remain unavailable instead of inheriting data from a parent entity. Coverage is 215 population, 209 nominal GDP, 209 GDP per capita, 208 GDP growth and 193 HDI values across 279 mapped entities.

## Initial map interaction

The map uses an in-app MapLibre style with a dark background and local GeoJSON features converted from TopoJSON. No paid basemap or API key is required for this initial view. Selected entities open a side panel while the map remains visible.

The Next.js client explicitly registers MapLibre's worker URL because the library's ESM worker must be emitted as a separate asset by the bundler. This follows MapLibre's current Next.js guidance.
