import records from "@/data/productive-structures.json";
import type { DataStatus } from "@/types/atlas";

export const productiveStructureTypes = {
  agricultural: { name: "Agricultural", color: "#9eaa6d" },
  industrial: { name: "Industrial", color: "#6e9d72" },
  extractive: { name: "Extractive", color: "#c6a35e" },
  financial: { name: "Financial", color: "#7392b5" },
  tourism: { name: "Tourism", color: "#74a9a0" },
  technology: { name: "Technology", color: "#69a5ae" },
  "service-based": { name: "Service-based", color: "#8b75a8" },
  diversified: { name: "Diversified", color: "#b2859c" },
} as const;

export type ProductiveStructureId = keyof typeof productiveStructureTypes;
export interface ProductiveStructureEvidence {
  structure: ProductiveStructureId;
  source: string;
  referenceYear: number | null;
  url: string;
  finding: string;
}
export interface ProductiveStructureClassification {
  entityId: number;
  structures: ProductiveStructureId[];
  status: DataStatus;
  reviewedOn: string;
  rationale: string;
  evidence: ProductiveStructureEvidence[];
}

export const productiveStructureClassifications = records as ProductiveStructureClassification[];
export const productiveStructuresByEntityId = new Map(productiveStructureClassifications.map((item) => [item.entityId, item]));

export function matchesProductiveStructureFilter(classification: ProductiveStructureClassification | undefined, selected: ProductiveStructureId | null) {
  return selected === null || Boolean(classification?.structures.includes(selected));
}
