import { readFile, writeFile } from "node:fs/promises";

const [countriesPath, mapUnitsPath, combinedPath, indexPath] = process.argv.slice(2);
if (!countriesPath || !mapUnitsPath || !combinedPath || !indexPath) {
  throw new Error("Usage: node scripts/prepare-geography.mjs countries.geojson map-units.geojson combined.geojson output-index.json");
}

const countries = JSON.parse(await readFile(countriesPath, "utf8"));
const mapUnits = JSON.parse(await readFile(mapUnitsPath, "utf8"));
const presentCodes = new Set(countries.features.map((item) => codeFor(item.properties)).filter(Boolean));
const presentNames = new Set(countries.features.map((item) => normal(item.properties.NAME_EN || item.properties.NAME)));
const supplements = mapUnits.features.filter((item) => {
  const properties = item.properties;
  const code = codeFor(properties);
  const separateGeoUnit = properties.LEVEL >= 3
    && properties.TYPE === "Geo unit"
    && code !== properties.ADM0_A3
    && !presentNames.has(normal(properties.NAME_EN || properties.NAME));
  return properties.LEVEL >= 2 && properties.TYPE !== "Lease" && code && (!presentCodes.has(code) || separateGeoUnit);
});

const sourceFeatures = [...countries.features, ...supplements];
const entities = sourceFeatures.map((item) => {
  const properties = item.properties;
  const name = properties.NAME_EN || properties.NAME || "Unnamed entity";
  const sovereignName = properties.SOVEREIGNT || name;
  const adminName = properties.ADMIN || name;
  const sourceType = properties.TYPE || "Unspecified";
  const kind = getKind(properties, sovereignName, adminName, sourceType);

  return {
    type: "Feature",
    id: Number(properties.NE_ID),
    properties: {
      neId: Number(properties.NE_ID),
      name,
      nameLong: properties.NAME_LONG || name,
      iso3: codeFor(properties),
      iso2: validCode(properties.ISO_A2) ? properties.ISO_A2 : validCode(properties.ISO_A2_EH) ? properties.ISO_A2_EH : null,
      m49: validCode(properties.ISO_N3) ? String(properties.ISO_N3) : validCode(properties.ISO_N3_EH) ? String(properties.ISO_N3_EH) : null,
      sovereignName,
      adminName,
      sovereignCode: properties.SOV_A3 || null,
      sourceType,
      sourceLevel: properties.LEVEL ?? null,
      kind,
      continent: properties.CONTINENT || null,
      subregion: properties.SUBREGION || null,
      wikidataId: properties.WIKIDATAID || null,
    },
    geometry: item.geometry,
  };
});

const sovereignByName = new Map(entities
  .filter((item) => item.properties.kind === "sovereign-state")
  .map((item) => [normal(item.properties.sovereignName), item.properties.neId]));

for (const item of entities) {
  const properties = item.properties;
  properties.parentId = properties.kind === "sovereign-state"
    ? null
    : sovereignByName.get(normal(properties.sovereignName)) ?? null;
  const parent = entities.find((candidate) => candidate.properties.neId === properties.parentId)?.properties;
  if (parent) {
    for (const identifier of ["iso3", "iso2", "m49"]) {
      if (properties[identifier] === parent[identifier]) properties[identifier] = null;
    }
  }
}

const ids = entities.map((item) => item.properties.neId);
if (ids.some((id) => !Number.isFinite(id)) || new Set(ids).size !== ids.length) {
  throw new Error("Natural Earth feature IDs are missing or duplicated.");
}

const collection = { type: "FeatureCollection", features: entities };
const index = entities.map((item) => item.properties).sort((a, b) => a.name.localeCompare(b.name, "en"));
await writeFile(combinedPath, JSON.stringify(collection));
await writeFile(indexPath, `${JSON.stringify(index, null, 2)}\n`);
console.log(`Prepared ${entities.length} country and territory features (${countries.features.length} base + ${supplements.length} territorial supplements).`);

function validCode(value) {
  return value !== undefined && value !== null && value !== "" && value !== "-99" && value !== -99;
}

function codeFor(properties) {
  if (validCode(properties.ISO_A3)) return properties.ISO_A3;
  if (validCode(properties.ISO_A3_EH)) return properties.ISO_A3_EH;
  if (validCode(properties.ADM0_A3)) return properties.ADM0_A3;
  return null;
}

function normal(value) {
  return String(value).normalize("NFKC").toLocaleLowerCase("en").trim();
}

function getKind(properties, sovereignName, adminName, sourceType) {
  if (["HKG", "MAC"].includes(properties.ISO_A3_EH || properties.ISO_A3)) return "special-administrative-region";
  if ((properties.ISO_A3_EH || properties.ISO_A3) === "TWN") return "other";
  if (normal(adminName) === normal(sovereignName) && codeFor(properties) === properties.ADM0_A3 && sourceType !== "Indeterminate") return "sovereign-state";
  if (sourceType === "Dependency" || ["Country", "Geo unit"].includes(sourceType)) return "dependent-territory";
  return "other";
}
