import records from "@/data/country-indicators.json";
import type { Indicator } from "@/types/atlas";

export type IndicatorId = "population" | "nominalGdp" | "gdpPerCapita" | "hdi" | "gdpGrowth";
export type CountryIndicatorValues = Record<IndicatorId, Indicator>;

interface CountryIndicatorRecord {
  entityId: number;
  sourceNames: { worldBank: string | null; undp: string | null };
  indicators: CountryIndicatorValues;
}

export const indicatorSnapshotMetadata = records.metadata;
export const countryIndicatorRecords = records.countries as CountryIndicatorRecord[];
export const indicatorsByEntityId = new Map(countryIndicatorRecords.map((record) => [record.entityId, record.indicators]));
export const indicatorSourceNamesByEntityId = new Map(countryIndicatorRecords.map((record) => [record.entityId, record.sourceNames]));

export const indicatorLabels: Record<IndicatorId, string> = {
  population: "Population",
  nominalGdp: "Nominal GDP",
  gdpPerCapita: "GDP per capita",
  hdi: "Human development index",
  gdpGrowth: "GDP growth",
};

export function formatIndicatorValue(id: IndicatorId, indicator: Indicator): string {
  if (indicator.value === null) return "Data unavailable";
  const value = Number(indicator.value);
  if (id === "population") return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
  if (id === "nominalGdp") return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 }).format(value);
  if (id === "gdpPerCapita") return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
  if (id === "hdi") return value.toFixed(3);
  return `${value.toFixed(1)}%`;
}
