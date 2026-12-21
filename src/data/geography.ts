import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import topology from "world-atlas/countries-110m.json";

export type CountryFeature = { id?: string | number; properties?: { name?: string }; type: string; geometry: Geometry };
const world = topology as unknown as { objects: { countries: never } };
export const countryFeatures = feature(topology as never, world.objects.countries) as unknown as FeatureCollection & { features: CountryFeature[] };
export const countryIndex = countryFeatures.features.map((item) => ({ id: String(item.id), name: item.properties?.name ?? "Unknown entity" }));
