# Technical Decisions

## Initial application structure

**Decision:** Use Next.js App Router, React and TypeScript, with a client-side MapLibre component loaded dynamically.

**Why:** The map needs browser APIs and interactive state. Loading it only in the browser keeps those details out of the server-rendered route. The rest of the application can remain a normal Next.js page.

**Alternatives considered:** A plain React/Vite app would also support the map, but the product specification names Next.js and Vercel. A server-rendered map component is not appropriate because WebGL needs a browser.

## Initial geographic data

**Decision:** Start with the `world-atlas` Natural Earth 1:110m country boundaries packaged with the app.

**Why:** It avoids a paid map service and an external tile-server dependency for the initial global view. M49/ISO numeric identifiers can be joined to a future country data index.

**Tradeoff:** Small territories are omitted or generalized at this scale. The data is suitable for global context, not regional detail. Replace or supplement it with a more detailed, documented boundary source before claiming complete territory coverage.

## Data integrity

**Decision:** Keep all statistical values unavailable until a record includes its value, unit, reference year, source and status. Mark classifications derived solely from examples in the product specification as provisional.

**Why:** A blank value is more trustworthy than a plausible-looking invented value. Analytical categories also need a rationale and review source.

## Initial map interaction

The map uses an in-app MapLibre style with a dark background and local GeoJSON features converted from TopoJSON. No paid basemap or API key is required for this initial view. Selected entities open a side panel while the map remains visible.

The Next.js client explicitly registers MapLibre's worker URL because the library's ESM worker must be emitted as a separate asset by the bundler. This follows MapLibre's current Next.js guidance.
