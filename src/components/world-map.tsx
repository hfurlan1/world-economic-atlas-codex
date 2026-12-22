"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { setWorkerUrl } from "maplibre-gl";
import type { Map as MapLibreMap } from "maplibre-gl";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";
import { archetypes } from "@/data/taxonomy";
import { economicClassificationByEntityId, matchesArchetypeFilter } from "@/data/economic-classifications";
import type { ArchetypeId } from "@/types/atlas";
import { politicalRegimeByEntityId, politicalRegimes } from "@/data/political-regime";
import type { PoliticalRegimeId } from "@/data/political-regime";
import { economicSystemByEntityId, economicSystems, matchesEconomicSystemFilter } from "@/data/economic-systems";
import type { EconomicSystemId } from "@/data/economic-systems";
import { productiveStructureTypes, productiveStructuresByEntityId, matchesProductiveStructureFilter } from "@/data/productive-structures";
import type { ProductiveStructureId } from "@/data/productive-structures";

setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString());

type AtlasFeature = { id?: string | number; type: "Feature"; properties: GeoJsonProperties; geometry: Geometry };
type AtlasTopology = { objects: Record<string, unknown> };
type AtlasCollection = FeatureCollection & { features: AtlasFeature[] };

export default function WorldMap({ selectedId, activeArchetypes, activeRegimes, activeSystems, activeStructure, activeLayer, onSelect }: { selectedId: string | null; activeArchetypes: ArchetypeId[]; activeRegimes: PoliticalRegimeId[]; activeSystems: EconomicSystemId[]; activeStructure: ProductiveStructureId | null; activeLayer: "archetypes" | "regimes" | "systems" | "structures"; onSelect: (id: string, name: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const hoverPopup = useRef<maplibregl.Popup | null>(null);
  const onSelectRef = useRef(onSelect);
  const [countries, setCountries] = useState<AtlasFeature[]>([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);

  useEffect(() => {
    if (!container.current || map.current) return;
    const instance = new maplibregl.Map({
      container: container.current,
      style: { version: 8, sources: {}, layers: [{ id: "ocean", type: "background", paint: { "background-color": "#0b1317" } }] },
      center: [8, 18],
      zoom: 0.4,
      minZoom: -0.5,
      maxZoom: 6,
      attributionControl: false,
      renderWorldCopies: false,
    });
    map.current = instance;
    instance.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

    instance.on("load", async () => {
      try {
        const response = await fetch("/data/world-entities.topojson");
        if (!response.ok) throw new Error("Boundary file could not be loaded.");
        const topology = await response.json() as AtlasTopology;
        const object = Object.values(topology.objects)[0];
        if (!object) throw new Error("Boundary file contains no polygon layer.");
        const collection = feature(topology as never, object as never) as unknown as AtlasCollection;
        const identifiedFeatures = collection.features.map((item) => {
          const neId = Number(item.properties?.neId);
          return {
            ...item,
            id: neId,
            properties: {
              ...item.properties,
              politicalRegime: politicalRegimeByEntityId.get(neId) ?? null,
              primaryArchetype: economicClassificationByEntityId.get(neId)?.primaryArchetype ?? null,
              economicSystem: economicSystemByEntityId.get(neId)?.system ?? null,
              productiveStructures: productiveStructuresByEntityId.get(neId)?.structures ?? [],
            },
          };
        });
        const sourceData = { ...collection, features: identifiedFeatures };

        instance.addSource("countries", { type: "geojson", data: sourceData });
        instance.addLayer({
          id: "country-fill",
          type: "fill",
          source: "countries",
          paint: {
            "fill-color": ["case",
              ["==", ["feature-state", "classification-layer"], "regimes"],
              ["match", ["get", "politicalRegime"],
                "closed-autocracy", politicalRegimes["closed-autocracy"].color,
                "electoral-autocracy", politicalRegimes["electoral-autocracy"].color,
                "electoral-democracy", politicalRegimes["electoral-democracy"].color,
                "liberal-democracy", politicalRegimes["liberal-democracy"].color,
                "#25343a"],
              ["==", ["feature-state", "classification-layer"], "systems"],
              ["match", ["get", "economicSystem"],
                "liberal-market-capitalism", economicSystems["liberal-market-capitalism"].color,
                "mixed-market-economy", economicSystems["mixed-market-economy"].color,
                "state-capitalism", economicSystems["state-capitalism"].color,
                "social-market-economy", economicSystems["social-market-economy"].color,
                "state-socialism", economicSystems["state-socialism"].color,
                "market-socialism", economicSystems["market-socialism"].color,
                "rentier-state-economy", economicSystems["rentier-state-economy"].color,
                "other-hybrid", economicSystems["other-hybrid"].color,
                "#25343a"],
              ["==", ["feature-state", "classification-layer"], "structures"],
              ["match", ["feature-state", "productive-structure-highlight"],
                "agricultural", productiveStructureTypes.agricultural.color,
                "industrial", productiveStructureTypes.industrial.color,
                "extractive", productiveStructureTypes.extractive.color,
                "financial", productiveStructureTypes.financial.color,
                "tourism", productiveStructureTypes.tourism.color,
                "technology", productiveStructureTypes.technology.color,
                "service-based", productiveStructureTypes["service-based"].color,
                "diversified", productiveStructureTypes.diversified.color,
                "#25343a"],
              ["match", ["get", "primaryArchetype"],
                "state-capitalism", archetypes["state-capitalism"].color,
                "state-socialism", archetypes["state-socialism"].color,
                "centralized-authoritarian", archetypes["centralized-authoritarian"].color,
                "tourism-island", archetypes["tourism-island"].color,
                "resource-rentier", archetypes["resource-rentier"].color,
                "financial-trade-hub", archetypes["financial-trade-hub"].color,
                "advanced-industrial", archetypes["advanced-industrial"].color,
                "commodity-agro-export", archetypes["commodity-agro-export"].color,
                "emerging-industrializing", archetypes["emerging-industrializing"].color,
                "advanced-services", archetypes["advanced-services"].color,
                "#25343a"]],
            "fill-opacity": ["case", ["boolean", ["feature-state", "selected"], false], 0.96, ["boolean", ["feature-state", "matches-filter"], true], 0.72, 0.2],
          },
        });
        instance.addLayer({ id: "country-border", type: "line", source: "countries", paint: { "line-color": "#0b1317", "line-width": 0.7, "line-opacity": 0.8 } });
        instance.addLayer({ id: "country-hover", type: "line", source: "countries", paint: { "line-color": "#e8e3d8", "line-width": 1.4 }, filter: ["==", ["id"], ""] });
        instance.fitBounds([[-180, -82], [180, 84]], { padding: { top: 74, right: 48, bottom: 64, left: 48 }, duration: 0 });
        instance.on("click", "country-fill", (event) => {
          const item = event.features?.[0];
          if (item?.id !== undefined) {
            hoverPopup.current?.remove();
            hoverPopup.current = null;
            onSelectRef.current(String(item.id), String(item.properties?.name ?? "Unknown entity"));
          }
        });
        instance.on("mousemove", "country-fill", (event) => {
          instance.getCanvas().style.cursor = "pointer";
          const hovered = event.features?.[0];
          if (hovered?.id !== undefined) {
            instance.setFilter("country-hover", ["==", ["id"], hovered.id]);
            const name = String(hovered.properties?.name ?? "Unknown entity");
            if (hoverPopup.current?.getElement().textContent === name) hoverPopup.current.setLngLat(event.lngLat);
            else {
              hoverPopup.current?.remove();
              hoverPopup.current = new maplibregl.Popup({ closeButton: false, closeOnClick: false, offset: 10, className: "map-country-tooltip" }).setLngLat(event.lngLat).setText(name).addTo(instance);
            }
          }
        });
        instance.on("mouseleave", "country-fill", () => {
          instance.getCanvas().style.cursor = "";
          instance.setFilter("country-hover", ["==", ["id"], ""]);
          hoverPopup.current?.remove();
          hoverPopup.current = null;
        });
        setCountries(identifiedFeatures);
      } catch {
        setLoadError(true);
      }
    });
    return () => { hoverPopup.current?.remove(); hoverPopup.current = null; instance.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const instance = map.current;
    if (!instance || !countries.length || !instance.isStyleLoaded()) return;
    for (const item of countries) {
      if (item.id !== undefined) instance.setFeatureState({ source: "countries", id: item.id }, { selected: String(item.id) === selectedId });
    }
    if (selectedId) {
      const item = countries.find((candidate) => String(candidate.id) === selectedId);
      if (item?.geometry.type === "Polygon" || item?.geometry.type === "MultiPolygon") {
        const points: number[][] = [];
        const visit = (value: unknown): void => {
          if (Array.isArray(value) && typeof value[0] === "number") points.push(value as number[]);
          else if (Array.isArray(value)) value.forEach(visit);
        };
        visit(item.geometry.coordinates);
        if (points.length) {
          const lngs = points.map((point) => point[0]);
          const lats = points.map((point) => point[1]);
          if (Math.max(...lngs) - Math.min(...lngs) < 100) instance.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding: 90, maxZoom: 4.4, duration: 900 });
        }
      }
    } else instance.fitBounds([[-180, -82], [180, 84]], { padding: { top: 74, right: 48, bottom: 64, left: 48 }, duration: 700 });
  }, [selectedId, countries]);

  useEffect(() => {
    const instance = map.current;
    if (!instance || !countries.length || !instance.isStyleLoaded()) return;
    for (const item of countries) {
      if (item.id !== undefined) {
        const classification = economicClassificationByEntityId.get(Number(item.id));
        const regime = item.properties?.politicalRegime as PoliticalRegimeId | null;
        const system = economicSystemByEntityId.get(Number(item.id));
        const structure = productiveStructuresByEntityId.get(Number(item.id));
        const matches = matchesArchetypeFilter(classification, activeArchetypes)
          && (!activeRegimes.length || Boolean(regime && activeRegimes.includes(regime)))
          && matchesEconomicSystemFilter(system, activeSystems)
          && matchesProductiveStructureFilter(structure, activeStructure);
        const structureHighlight = structure?.structures.includes(activeStructure as ProductiveStructureId) ? activeStructure : null;
        instance.setFeatureState({ source: "countries", id: item.id }, { "matches-filter": matches, "classification-layer": activeLayer, "productive-structure-highlight": structureHighlight });
      }
    }
  }, [activeArchetypes, activeRegimes, activeSystems, activeStructure, activeLayer, countries]);

  return <div className="map-shell"><div className="map-canvas" ref={container} aria-label="Interactive world map" />{loadError && <div className="map-data-error">The world boundary file could not be loaded.</div>}</div>;
}
