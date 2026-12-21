import systems from "@/data/economic-systems.json";
import type { DataStatus } from "@/types/atlas";

export const economicSystems = {
  "liberal-market-capitalism": { name: "Liberal market capitalism", color: "#7893a3" },
  "mixed-market-economy": { name: "Mixed market economy", color: "#829b83" },
  "state-capitalism": { name: "State capitalism", color: "#c98762" },
  "social-market-economy": { name: "Social market economy", color: "#7ca69c" },
  "state-socialism": { name: "State socialism", color: "#b66f76" },
  "market-socialism": { name: "Market socialism", color: "#ab88a0" },
  "rentier-state-economy": { name: "Rentier state economy", color: "#c6a35e" },
  "other-hybrid": { name: "Other hybrid arrangement", color: "#8c91a6" },
} as const;

export type EconomicSystemId = keyof typeof economicSystems;

export interface EconomicSystemEvidence {
  source: string;
  referenceYear: number | null;
  url: string;
  finding: string;
}

export interface EconomicSystemClassification {
  entityId: number;
  system: EconomicSystemId;
  status: DataStatus;
  reviewedOn: string;
  rationale: string;
  evidence: EconomicSystemEvidence[];
}

export const economicSystemClassifications = systems as EconomicSystemClassification[];
export const economicSystemByEntityId = new Map(economicSystemClassifications.map((item) => [item.entityId, item]));

export function matchesEconomicSystemFilter(classification: EconomicSystemClassification | undefined, active: EconomicSystemId[]) {
  return active.length === 0 || Boolean(classification && active.includes(classification.system));
}
