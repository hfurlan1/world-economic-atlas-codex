import sourceData from "@/data/political-regime-2025.json";
import { countryIndex } from "@/data/geography";

export type PoliticalRegimeId = keyof typeof sourceData.categories;

export const politicalRegimes: Record<PoliticalRegimeId, { name: string; color: string }> = {
  "closed-autocracy": { name: "Closed autocracy", color: "#a66d78" },
  "electoral-autocracy": { name: "Electoral autocracy", color: "#c79a63" },
  "electoral-democracy": { name: "Electoral democracy", color: "#7eaa93" },
  "liberal-democracy": { name: "Liberal democracy", color: "#7798b5" },
};

export const politicalRegimeYear = sourceData.year;
export const politicalRegimeSource = sourceData.source;
export const politicalRegimeSourceUrl = sourceData.sourceUrl;
export const unclassifiedPoliticalSourceNames = sourceData.unclassified;

const nameAliases: Record<string, string> = {
  China: "People's Republic of China",
  Congo: "Republic of the Congo",
  "Cote d'Ivoire": "Ivory Coast",
  "Democratic Republic of Congo": "Democratic Republic of the Congo",
  Gambia: "The Gambia",
  Czechia: "Czech Republic",
  "Sao Tome and Principe": "São Tomé and Príncipe",
  "United States": "United States of America",
};

const entityByName = new Map(countryIndex.map((entity) => [normalize(entity.name), entity]));
const regimeByEntityId = new Map<number, PoliticalRegimeId>();
const unmatchedSourceNames: string[] = [];

for (const [regimeId, names] of Object.entries(sourceData.categories) as [PoliticalRegimeId, string[]][]) {
  for (const sourceName of names) {
    const targetName = nameAliases[sourceName] ?? sourceName;
    const entity = entityByName.get(normalize(targetName));
    if (!entity) {
      unmatchedSourceNames.push(sourceName);
      continue;
    }
    regimeByEntityId.set(entity.neId, regimeId);
  }
}

export const politicalRegimeByEntityId: ReadonlyMap<number, PoliticalRegimeId> = regimeByEntityId;
export const unmatchedPoliticalSourceNames: readonly string[] = unmatchedSourceNames;

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("en").replace(/[^a-z0-9]+/g, " ").trim();
}
