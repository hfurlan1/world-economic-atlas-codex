"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight, CircleHelp, Compass, Globe2, Layers3, RotateCcw, Search, X } from "lucide-react";
import { archetypes } from "@/data/taxonomy";
import { countryById, countryIndex } from "@/data/geography";
import { economicClassificationByEntityId, economicClassifications, matchesArchetypeFilter } from "@/data/economic-classifications";
import type { GeographicEntity } from "@/data/geography";
import type { ArchetypeId } from "@/types/atlas";
import { politicalRegimeByEntityId, politicalRegimes, politicalRegimeSource, politicalRegimeSourceUrl, politicalRegimeYear } from "@/data/political-regime";
import type { PoliticalRegimeId } from "@/data/political-regime";
import { economicSystemByEntityId, economicSystemClassifications, economicSystems, matchesEconomicSystemFilter } from "@/data/economic-systems";
import type { EconomicSystemId } from "@/data/economic-systems";
import { productiveStructureClassifications, productiveStructureTypes, productiveStructuresByEntityId } from "@/data/productive-structures";
import type { ProductiveStructureId } from "@/data/productive-structures";
import { formatIndicatorValue, indicatorLabels, indicatorsByEntityId, indicatorSourceNamesByEntityId } from "@/data/country-indicators";
import type { IndicatorId } from "@/data/country-indicators";

type MapLayer = "archetypes" | "regimes" | "systems" | "structures";

const WorldMap = dynamic(() => import("@/components/world-map"), {
  ssr: false,
  loading: () => <div className="map-loading">Preparing the atlas…</div>,
});

export default function AtlasApp() {
  const [selected, setSelected] = useState<{ id: string; name: string } | null>(null);
  const [active, setActive] = useState<ArchetypeId[]>([]);
  const [activeRegimes, setActiveRegimes] = useState<PoliticalRegimeId[]>([]);
  const [activeSystems, setActiveSystems] = useState<EconomicSystemId[]>([]);
  const [activeStructure, setActiveStructure] = useState<ProductiveStructureId | null>(null);
  const [activeLayer, setActiveLayer] = useState<MapLayer>("archetypes");
  const [search, setSearch] = useState("");
  const [profileExpanded, setProfileExpanded] = useState(false);
  useEffect(() => {
    if (!profileExpanded) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setProfileExpanded(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [profileExpanded]);
  const matchingCount = countryIndex.filter((entity) => {
    const classification = economicClassificationByEntityId.get(entity.neId);
    const regime = politicalRegimeByEntityId.get(entity.neId);
    const system = economicSystemByEntityId.get(entity.neId);
    const structure = productiveStructuresByEntityId.get(entity.neId);
    return matchesArchetypeFilter(classification, active)
      && (!activeRegimes.length || Boolean(regime && activeRegimes.includes(regime)))
      && matchesEconomicSystemFilter(system, activeSystems)
      && (!activeStructure || Boolean(structure?.structures.includes(activeStructure)));
  }).length;
  const coverageByLayer = { archetypes: economicClassifications.length, regimes: politicalRegimeByEntityId.size, systems: economicSystemClassifications.length, structures: productiveStructureClassifications.length };
  const classificationCoverage = `${coverageByLayer[activeLayer]}/${countryIndex.length}`;
  const searchResults = search.trim().length > 1 ? countryIndex.filter((country) => country.name.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 6) : [];
  const selectedEntity = selected ? countryById.get(selected.id) : undefined;

  function toggle(id: ArchetypeId) {
    setActiveLayer("archetypes");
    setActive((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleRegime(id: PoliticalRegimeId) {
    setActiveLayer("regimes");
    setActiveRegimes((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleSystem(id: EconomicSystemId) {
    setActiveLayer("systems");
    setActiveSystems((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleStructure(id: ProductiveStructureId) {
    setActiveLayer("structures");
    setActiveStructure((current) => current === id ? null : id);
  }

  return (
    <main className="atlas-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="World Economic Atlas home">
          <span className="brand-mark"><Globe2 size={19} strokeWidth={1.5} /></span>
          <span className="brand-name">WORLD <i>ECONOMIC</i> ATLAS</span>
        </a>
        <nav className="topnav" aria-label="Main navigation">
          <a className="nav-active" href="#map">Atlas <span /></a>
          <a href="#methodology">Methodology</a>
          <button className="nav-muted" title="Country comparison is planned for a future milestone">Compare <span className="soon">SOON</span></button>
        </nav>
        <div className="header-right"><span className="status-dot" /> <span>GLOBAL OVERVIEW</span><button className="help-button" aria-label="About this atlas"><CircleHelp size={16} /></button></div>
      </header>

      <section className="atlas-layout" id="map">
        <aside className="sidebar">
          <div className="side-heading"><div><span className="eyebrow">EXPLORE THE WORLD</span><h1>Economic<br /><em>landscapes.</em></h1></div><Compass size={22} strokeWidth={1.3} /></div>
          <p className="intro-copy">A living atlas of the systems, structures and forces shaping national economies.</p>

          <div className="search-wrap"><div className="search-box"><Search size={15} /><input aria-label="Search countries" placeholder="Find a country or territory" value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></div>{searchResults.length > 0 && <div className="search-results">{searchResults.map((country) => <button key={country.neId} onClick={() => { setSelected({ id: String(country.neId), name: country.name }); setSearch(""); }}>{country.name}<span>↗</span></button>)}</div>}{search.length > 1 && searchResults.length === 0 && <div className="search-results"><span>No matching boundary in this map dataset.</span></div>}</div>

          <div className="filter-section">
            <div className="section-label"><span>MAP LAYER</span><span className="layer-active"><Layers3 size={12} /> {activeLayer === "regimes" ? "POLITICAL REGIME" : activeLayer === "systems" ? "ECONOMIC SYSTEM" : activeLayer === "structures" ? "PRODUCTIVE STRUCTURE" : "ARCHETYPES"}</span></div>
            <div className="map-layer-options" aria-label="Map layer">
              {([["archetypes", "Economic archetypes"], ["regimes", "Political regime"], ["systems", "Economic system"], ["structures", "Productive structure"]] as [MapLayer, string][]).map(([id, label]) => <button className={`layer-picker ${activeLayer === id ? "is-active" : ""}`} key={id} onClick={() => setActiveLayer(id)} aria-pressed={activeLayer === id}><span>{label}{id === "regimes" ? ` · V-Dem ${politicalRegimeYear}` : ""}</span>{activeLayer === id && <Layers3 size={13} />}</button>)}
            </div>
            <div className="section-label archetype-heading"><span>ECONOMIC ARCHETYPE FILTER</span></div>
            <div className="archetype-list">
              {(Object.entries(archetypes) as [ArchetypeId, (typeof archetypes)[ArchetypeId]][]).map(([id, item], index) => (
                <button className={`archetype-row ${active.includes(id) ? "is-active" : ""}`} key={id} onClick={() => toggle(id)} aria-pressed={active.includes(id)}>
                  <span className="category-number">{String(index + 1).padStart(2, "0")}</span><span className="category-swatch" style={{ "--swatch": item.color } as React.CSSProperties} /><span className="category-name">{item.name}</span><span className="category-check">{active.includes(id) ? "✓" : ""}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section secondary-filters">
            <div className="section-label regime-heading"><span>POLITICAL REGIME</span><span className="coming-label">V-DEM · {politicalRegimeYear}</span></div>
            <div className="archetype-list regime-list">
              {(Object.entries(politicalRegimes) as [PoliticalRegimeId, (typeof politicalRegimes)[PoliticalRegimeId]][]).map(([id, item]) => (
                <button className={`archetype-row ${activeRegimes.includes(id) ? "is-active" : ""}`} key={id} onClick={() => toggleRegime(id)} aria-pressed={activeRegimes.includes(id)}>
                  <span className="category-number">V</span><span className="category-swatch" style={{ "--swatch": item.color } as React.CSSProperties} /><span className="category-name">{item.name}</span><span className="category-check">{activeRegimes.includes(id) ? "✓" : ""}</span>
                </button>
              ))}
            </div>
            <div className="section-label regime-heading"><span>ECONOMIC SYSTEM</span><span className="coming-label">{economicSystemClassifications.length} SOURCED</span></div>
            <div className="archetype-list regime-list">
              {(Object.entries(economicSystems) as [EconomicSystemId, (typeof economicSystems)[EconomicSystemId]][]).map(([id, item]) => (
                <button className={`archetype-row ${activeSystems.includes(id) ? "is-active" : ""}`} key={id} onClick={() => toggleSystem(id)} aria-pressed={activeSystems.includes(id)}>
                  <span className="category-number">E</span><span className="category-swatch" style={{ "--swatch": item.color } as React.CSSProperties} /><span className="category-name">{item.name}</span><span className="category-check">{activeSystems.includes(id) ? "✓" : ""}</span>
                </button>
              ))}
            </div>
            <div className="section-label regime-heading"><span>PRODUCTIVE STRUCTURE</span><span className="coming-label">{productiveStructureClassifications.length} SOURCED</span></div>
            <p className="structure-note">Select one structure to highlight it. Countries may have more than one.</p>
            <div className="archetype-list regime-list">
              {(Object.entries(productiveStructureTypes) as [ProductiveStructureId, (typeof productiveStructureTypes)[ProductiveStructureId]][]).map(([id, item], index) => (
                <button className={`archetype-row ${activeStructure === id ? "is-active" : ""}`} key={id} onClick={() => toggleStructure(id)} aria-pressed={activeStructure === id}>
                  <span className="category-number">{String(index + 1).padStart(2, "0")}</span><span className="category-swatch" style={{ "--swatch": item.color } as React.CSSProperties} /><span className="category-name">{item.name}</span><span className="category-check">{activeStructure === id ? "✓" : ""}</span>
                </button>
              ))}
            </div>
          </div>
          <button className="reset-button" onClick={() => { setActive([]); setActiveRegimes([]); setActiveSystems([]); setActiveStructure(null); setActiveLayer("archetypes"); setSearch(""); setSelected(null); }}><RotateCcw size={13} /> Reset view and filters</button>
          <div className="sidebar-foot"><span className="tiny-globe">◎</span><span>Classification is analytical.<br />Explore the <a href="#methodology">methodology ↗</a></span></div>
        </aside>

        <section className="map-stage" aria-label="World map and geographic exploration">
          <WorldMap selectedId={selected?.id ?? null} activeArchetypes={active} activeRegimes={activeRegimes} activeSystems={activeSystems} activeStructure={activeStructure} activeLayer={activeLayer} onSelect={(id, name) => setSelected({ id, name })} />
          <div className="map-topline"><span><span className="tiny-rule" /> WORLD / {activeLayer === "regimes" ? "POLITICAL REGIMES" : activeLayer === "systems" ? "ECONOMIC SYSTEMS" : activeLayer === "structures" ? "PRODUCTIVE STRUCTURES" : "ECONOMIC ARCHETYPES"}</span><span>MAP 01 <b>—</b> {activeLayer === "regimes" ? `V-DEM · ${politicalRegimeYear}` : activeLayer === "systems" ? `${economicSystemClassifications.length} SOURCED SYSTEMS` : activeLayer === "structures" ? `${productiveStructureClassifications.length} SOURCED PROFILES` : "10 ARCHETYPES"}</span></div>
          <div className="map-caption"><span className="caption-index">01</span><span><b>One world, many economies.</b><small>Patterns emerge when we look across borders.</small></span></div>
          <div className="map-tools"><button onClick={() => setSelected(null)} title="Return to global view"><Globe2 size={15} /></button></div>
          <div className="map-attribution">BOUNDARIES: NATURAL EARTH · 1:10M · SIMPLIFIED</div>
          {selected && selectedEntity && <CountryPanel entity={selectedEntity} expanded={profileExpanded} onExpandedChange={setProfileExpanded} onClose={() => { setSelected(null); setProfileExpanded(false); }} />}
          <div className="map-footer"><span><i /> {matchingCount} {active.length || activeRegimes.length || activeSystems.length || activeStructure ? "MATCHING ENTITIES" : "BOUNDARIES"}</span><span>{activeLayer.toUpperCase()} {classificationCoverage} <b>·</b> {activeLayer === "regimes" ? "V-DEM" : "PROVISIONAL"}</span><span>REFERENCE: {activeLayer === "regimes" ? `V-DEM · ${politicalRegimeYear}` : "—"}</span></div>
        </section>
      </section>
      <footer className="page-footer" id="methodology"><span>WORLD ECONOMIC ATLAS <span className="footer-sep">/</span> A PROJECT IN PROGRESS</span><span>Clearer ways to see how economies work.</span></footer>
    </main>
  );
}

function CountryPanel({ entity, expanded, onExpandedChange, onClose }: { entity: GeographicEntity; expanded: boolean; onExpandedChange: (value: boolean) => void; onClose: () => void }) {
  const panelRef = useRef<HTMLElement>(null);
  const expandButtonRef = useRef<HTMLButtonElement>(null);
  const wasExpanded = useRef(false);
  useEffect(() => {
    if (expanded) panelRef.current?.focus();
    else if (wasExpanded.current) expandButtonRef.current?.focus();
    wasExpanded.current = expanded;
  }, [expanded]);
  const classification = economicClassificationByEntityId.get(entity.neId);
  const archetype = classification ? archetypes[classification.primaryArchetype] : null;
  const regimeId = politicalRegimeByEntityId.get(entity.neId);
  const regime = regimeId ? politicalRegimes[regimeId] : null;
  const systemClassification = economicSystemByEntityId.get(entity.neId);
  const system = systemClassification ? economicSystems[systemClassification.system] : null;
  const structureClassification = productiveStructuresByEntityId.get(entity.neId);
  const indicators = indicatorsByEntityId.get(entity.neId);
  const indicatorSourceNames = indicatorSourceNamesByEntityId.get(entity.neId);
  const sourcedIndicatorCount = Object.values(indicators ?? {}).filter((item) => item.value !== null).length;
  const parent = entity.parentId === null ? null : countryById.get(String(entity.parentId));
  const kindLabel: Record<GeographicEntity["kind"], string> = {
    "sovereign-state": "Sovereign state",
    "dependent-territory": "Territory",
    "special-administrative-region": "Special administrative region",
    other: "Other geographic entity",
  };
  const panel = (
    <aside ref={panelRef} tabIndex={expanded ? -1 : undefined} className={`country-panel ${expanded ? "is-expanded" : ""}`} aria-label={`${entity.name} profile`} role={expanded ? "dialog" : undefined} aria-modal={expanded ? "true" : undefined}>
      <div className="panel-top"><span>GEOGRAPHIC PROFILE <b>·</b> {entity.iso3 ?? `NE ${entity.neId}`}</span><button onClick={onClose} aria-label="Close profile"><X size={16} /></button></div>
      <div className="profile-title"><span className="profile-kicker">GEOGRAPHIC PROFILE</span><h2>{entity.name}</h2><p>{kindLabel[entity.kind]}{parent ? <> <span>·</span> Natural Earth lists under {parent.name}</> : null}</p></div>
      <div className="profile-classification regime-profile"><span className="section-label">POLITICAL REGIME · {politicalRegimeYear}</span>{regime ? <div className="profile-archetype"><i style={{ background: regime.color }} />{regime.name}</div> : <div className="unclassified"><span /> No {politicalRegimeYear} regime value in source</div>}<small className="classification-source"><a href={politicalRegimeSourceUrl} target="_blank" rel="noreferrer">{politicalRegimeSource} ↗</a></small></div>
      <div className="profile-classification"><span className="section-label">ECONOMIC SYSTEM</span>{system ? <div className="profile-archetype"><i style={{ background: system.color }} />{system.name}<span className="provisional-tag">{systemClassification?.status.toUpperCase()}</span></div> : <div className="unclassified"><span /> No reviewed system profile yet</div>}{systemClassification && <><p className="profile-summary">{systemClassification.rationale}</p><div className="classification-sources">{systemClassification.evidence.map((item) => <a key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.source}{item.referenceYear ? ` · ${item.referenceYear}` : ""} ↗</a>)}</div></>}</div>
      <div className="profile-classification"><span className="section-label">PRODUCTIVE STRUCTURE</span>{structureClassification ? <><div className="structure-tags">{structureClassification.structures.map((id) => <span key={id}><i style={{ background: productiveStructureTypes[id].color }} />{productiveStructureTypes[id].name}</span>)}<span className="provisional-tag">{structureClassification.status.toUpperCase()}</span></div><p className="profile-summary">{structureClassification.rationale}</p><div className="classification-sources">{structureClassification.evidence.map((item) => <a key={`${item.structure}-${item.url}`} href={item.url} target="_blank" rel="noreferrer">{productiveStructureTypes[item.structure].name}: {item.source}{item.referenceYear ? ` · ${item.referenceYear}` : ""} ↗</a>)}</div></> : <div className="unclassified"><span /> No reviewed structure profile yet</div>}</div>
      <div className="profile-classification"><span className="section-label">PRIMARY ECONOMIC ARCHETYPE</span>{archetype ? <div className="profile-archetype"><i style={{ background: archetype.color }} />{archetype.name}<span className="provisional-tag" title={`Reviewed ${classification?.reviewedOn}`}>{classification?.status.toUpperCase()}</span></div> : <div className="unclassified"><span /> Classification pending source review</div>}{classification && <p className="profile-summary">{classification.rationale}</p>}{classification && classification.evidence.length > 0 && <div className="classification-sources">{classification.evidence.map((item) => <a key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.source}{item.referenceYear ? ` · ${item.referenceYear}` : ""} ↗</a>)}</div>}{classification && classification.secondaryArchetypes.length > 0 && <div className="secondary-archetypes"><span>SECONDARY</span>{classification.secondaryArchetypes.map((id) => <span key={id}>{archetypes[id].name}</span>)}</div>}</div>
      <div className="profile-rule" />
      <div className="section-label indicator-label">KEY INDICATORS <span>{sourcedIndicatorCount}/5 SOURCED</span></div>
      <div className="indicator-grid">{(["population", "nominalGdp", "gdpPerCapita", "hdi", "gdpGrowth"] as IndicatorId[]).map((id) => {
        const item = indicators?.[id];
        const sourceCountryName = id === "hdi" ? indicatorSourceNames?.undp : indicatorSourceNames?.worldBank;
        return <div className="indicator" key={id}><span>{indicatorLabels[id]}</span><b>{item ? formatIndicatorValue(id, item) : "Data unavailable"}</b><small>{item?.year ? `Reference year ${item.year}` : "No sourced observation"}</small>{item?.sourceUrl && item.source ? <a href={item.sourceUrl} target="_blank" rel="noreferrer" title={`${item.source}${sourceCountryName ? ` · Source table name: ${sourceCountryName}` : ""}`}>{item.source} ↗</a> : <a className="indicator-source-unavailable">No source record</a>}</div>;
      })}</div>
      <div className="panel-note"><span>i</span><p>Each figure shows its source and reference year. Nominal GDP and per-person GDP use current US dollars, so exchange rates affect comparisons.</p></div>
      <div className="panel-actions"><button ref={expandButtonRef} onClick={() => onExpandedChange(!expanded)}>{expanded ? "COLLAPSE PROFILE" : "EXPAND PROFILE"} {expanded ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}</button><button disabled>COMPARE <ArrowDownRight size={13} /></button></div>
    </aside>
  );
  return expanded ? <div className="profile-modal" onClick={onClose}><div onClick={(event) => event.stopPropagation()}>{panel}</div></div> : panel;
}
