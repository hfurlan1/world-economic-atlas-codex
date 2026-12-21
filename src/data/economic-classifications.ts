import classifications from "@/data/economic-classifications.json";
import type { ArchetypeId, DataStatus } from "@/types/atlas";

export interface ClassificationEvidence {
  source: string;
  referenceYear: number | null;
  url: string;
  finding: string;
}

export interface EconomicClassification {
  entityId: number;
  primaryArchetype: ArchetypeId;
  secondaryArchetypes: ArchetypeId[];
  status: DataStatus;
  reviewedOn: string;
  rationale: string;
  evidence: ClassificationEvidence[];
}

export const economicClassifications = classifications as EconomicClassification[];
export const economicClassificationByEntityId = new Map(economicClassifications.map((item) => [item.entityId, item]));

export function matchesArchetypeFilter(classification: EconomicClassification | undefined, active: ArchetypeId[]) {
  return active.length === 0 || Boolean(classification && [classification.primaryArchetype, ...classification.secondaryArchetypes].some((id) => active.includes(id)));
}
