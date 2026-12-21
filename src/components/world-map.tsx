"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import { setWorkerUrl } from "maplibre-gl";
import type { Map as MapLibreMap } from "maplibre-gl";
import { archetypes, exampleClassifications } from "@/data/taxonomy";
import { countryFeatures } from "@/data/geography";
import type { ArchetypeId } from "@/types/atlas";

setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString());

export default function WorldMap({ selectedId, activeArchetypes, onSelect }: { selectedId: string | null; activeArchetypes: ArchetypeId[]; onSelect: (id: string, name: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const onSelectRef = useRef(onSelect);

  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);

  useEffect(() => {
    if (!container.current || map.current) return;
    const instance = new maplibregl.Map({
      container: container.current,
      style: {
        version: 8,
        sources: {},
        layers: [{ id: "ocean", type: "background", paint: { "background-color": "#0b1317" } }],
      },
      center: [8, 18],
      zoom: 0.4,
      minZoom: -0.5,
      maxZoom: 6,
      attributionControl: false,
      renderWorldCopies: false,
    });
    map.current = instance;
    instance.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

    instance.on("load", () => {
      instance.addSource("countries", { type: "geojson", data: countryFeatures });
      instance.addLayer({
        id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": ["match", ["to-string", ["id"]],
            "156", archetypes["state-capitalism"].color,
            "192", archetypes["state-socialism"].color,
            "408", archetypes["centralized-authoritarian"].color,
            "462", archetypes["tourism-island"].color,
            "682", archetypes["resource-rentier"].color,
            "702", archetypes["financial-trade-hub"].color,
            "276", archetypes["advanced-industrial"].color,
            "076", archetypes["commodity-agro-export"].color,
            "356", archetypes["emerging-industrializing"].color,
            "756", archetypes["advanced-services"].color,
            "#25343a"],
          "fill-opacity": ["case", ["boolean", ["feature-state", "selected"], false], 0.96, ["boolean", ["feature-state", "matches-filter"], true], 0.72, 0.2],
        },
      });
      instance.addLayer({ id: "country-border", type: "line", source: "countries", paint: { "line-color": "#0b1317", "line-width": 0.75, "line-opacity": 0.9 } });
      instance.addLayer({ id: "country-hover", type: "line", source: "countries", paint: { "line-color": "#e8e3d8", "line-width": 1.4 }, filter: ["==", ["id"], ""] });
      instance.fitBounds([[-180, -82], [180, 84]], { padding: { top: 74, right: 48, bottom: 64, left: 48 }, duration: 0 });
      instance.on("click", "country-fill", (event) => {
        const item = event.features?.[0];
        if (item?.id !== undefined) onSelectRef.current(String(item.id), String(item.properties?.name ?? "Unknown entity"));
      });
      instance.on("mousemove", "country-fill", (event) => {
        instance.getCanvas().style.cursor = "pointer";
        const id = event.features?.[0]?.id;
        if (id !== undefined) instance.setFilter("country-hover", ["==", ["id"], String(id)]);
      });
      instance.on("mouseleave", "country-fill", () => {
        instance.getCanvas().style.cursor = "";
        instance.setFilter("country-hover", ["==", ["id"], ""]);
      });
    });
    return () => { instance.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const instance = map.current;
    if (!instance || !instance.isStyleLoaded()) return;
    for (const item of countryFeatures.features) {
      if (item.id !== undefined) instance.setFeatureState({ source: "countries", id: item.id }, { selected: String(item.id) === selectedId });
    }
    if (selectedId) {
      const item = countryFeatures.features.find((candidate) => String(candidate.id) === selectedId);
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
  }, [selectedId]);

  useEffect(() => {
    const instance = map.current;
    if (!instance?.isStyleLoaded() || !instance.getSource("countries")) return;
    for (const item of countryFeatures.features) {
      if (item.id !== undefined) {
        const category = exampleClassifications[String(item.id)];
        instance.setFeatureState({ source: "countries", id: item.id }, { "matches-filter": activeArchetypes.length === 0 || Boolean(category && activeArchetypes.includes(category)) });
      }
    }
  }, [activeArchetypes]);

  return <div className="map-canvas" ref={container} aria-label="Interactive world map" />;
}
