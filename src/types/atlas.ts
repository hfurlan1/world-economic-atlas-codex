export type ArchetypeId =
  | "state-capitalism"
  | "state-socialism"
  | "centralized-authoritarian"
  | "tourism-island"
  | "resource-rentier"
  | "financial-trade-hub"
  | "advanced-industrial"
  | "commodity-agro-export"
  | "emerging-industrializing"
  | "advanced-services";

export type DataStatus = "verified" | "estimate" | "historical" | "unavailable" | "provisional";

export interface Indicator<T extends number | string = number> {
  value: T | null;
  unit: string;
  year: number | null;
  source: string | null;
  sourceUrl?: string | null;
  status: DataStatus;
}

export interface CountryProfile {
  id: string;
  m49: string;
  iso2?: string;
  iso3?: string;
  name: string;
  kind: "sovereign-state" | "dependent-territory" | "special-administrative-region" | "other";
  parentId?: string;
  continent?: string;
  subregion?: string;
  primaryArchetype: ArchetypeId | null;
  secondaryArchetypes: ArchetypeId[];
  regimeType?: string;
  institutionalStructure?: string;
  economicSystem?: string;
  productiveStructure: string[];
  classificationStatus: DataStatus;
  rationale?: string;
  indicators: {
    population: Indicator;
    nominalGdp: Indicator;
    gdpPerCapita: Indicator;
    hdi: Indicator;
    gdpGrowth: Indicator;
  };
}
