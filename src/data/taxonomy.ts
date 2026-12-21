import type { ArchetypeId } from "@/types/atlas";

export const archetypes: Record<ArchetypeId, { name: string; color: string; description: string }> = {
  "state-capitalism": { name: "State capitalism", color: "#c98762", description: "The state plays a strategic role in investment, credit and major sectors." },
  "state-socialism": { name: "State socialism", color: "#b66f76", description: "Predominant state ownership and planning shape economic activity." },
  "centralized-authoritarian": { name: "Centralized authoritarian", color: "#8b75a8", description: "Economic and political control are highly concentrated." },
  "tourism-island": { name: "Tourism-dependent island", color: "#74a9a0", description: "Tourism and related services play an outsized economic role." },
  "resource-rentier": { name: "Resource-rentier", color: "#c6a35e", description: "Natural resource revenues strongly influence public finances and exports." },
  "financial-trade-hub": { name: "Financial and trade hub", color: "#7392b5", description: "Trade, finance and logistics connect the economy to global flows." },
  "advanced-industrial": { name: "Advanced industrial", color: "#6e9d72", description: "Sophisticated manufacturing and industrial supply chains are prominent." },
  "commodity-agro-export": { name: "Commodity and agro-export", color: "#8d9d58", description: "Commodity exports strongly shape the country's international position." },
  "emerging-industrializing": { name: "Emerging industrializing", color: "#b2859c", description: "Industrial expansion and structural transformation are underway." },
  "advanced-services": { name: "Advanced services", color: "#69a5ae", description: "Knowledge-intensive and high-value services are prominent." },
};

// Illustrative examples come from the owner's specification and need sourced review before being treated as final classifications.
export const exampleClassifications: Record<string, ArchetypeId> = {
  "156": "state-capitalism",
  "192": "state-socialism",
  "408": "centralized-authoritarian",
  "462": "tourism-island",
  "682": "resource-rentier",
  "702": "financial-trade-hub",
  "276": "advanced-industrial",
  "076": "commodity-agro-export",
  "356": "emerging-industrializing",
  "756": "advanced-services",
};
