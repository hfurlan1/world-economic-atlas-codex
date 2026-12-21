import entities from "@/data/country-index.json";

export type GeographicKind = "sovereign-state" | "dependent-territory" | "special-administrative-region" | "other";

export interface GeographicEntity {
  neId: number;
  name: string;
  nameLong: string;
  iso3: string | null;
  iso2: string | null;
  m49: string | null;
  sovereignName: string;
  adminName: string;
  sovereignCode: string | null;
  sourceType: string;
  sourceLevel: number | null;
  kind: GeographicKind;
  continent: string | null;
  subregion: string | null;
  wikidataId: string | null;
  parentId: number | null;
}

export const countryIndex = entities as GeographicEntity[];
export const countryById = new Map(countryIndex.map((entity) => [String(entity.neId), entity]));
