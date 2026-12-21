"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight, ChevronDown, CircleHelp, Compass, Globe2, Layers3, RotateCcw, Search, X } from "lucide-react";
import { archetypes } from "@/data/taxonomy";
import { countryById, countryIndex } from "@/data/geography";
import { economicClassificationByEntityId, economicClassifications, matchesArchetypeFilter } from "@/data/economic-classifications";
import type { GeographicEntity } from "@/data/geography";
import type { ArchetypeId } from "@/types/atlas";
import { politicalRegimeByEntityId, politicalRegimes, politicalRegimeSource, politicalRegimeSourceUrl, politicalRegimeYear } from "@/data/political-regime";
import type { PoliticalRegimeId } from "@/data/political-regime";

const WorldMap = dynamic(() => import("@/components/world-map"), {
  ssr: false,
  loading: () => <div className="map-loading">Preparing the atlas…</div>,
});

export default function AtlasApp() {
  const [selected, setSelected] = useState<{ id: string; name: string } | null>(null);
  const [active, setActive] = useState<ArchetypeId[]>([]);
  const [activeRegimes, setActiveRegimes] = useState<PoliticalRegimeId[]>([]);
  const [search, setSearch] = useState("");
  const matchingCount = countryIndex.filter((entity) => {
    const classification = economicClassificationByEntityId.get(entity.neId);
    const regime = politicalRegimeByEntityId.get(entity.neId);
    return matchesArchetypeFilter(classification, active)
      && (!activeRegimes.length || Boolean(regime && activeRegimes.includes(regime)));
  }).length;
  const classificationCoverage = `${economicClassifications.length}/${countryIndex.length}`;
  const searchResults = search.trim().length > 1 ? countryIndex.filter((country) => country.name.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 6) : [];
  const selectedEntity = selected ? countryById.get(selected.id) : undefined;

  function toggle(id: ArchetypeId) {
    setActive((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleRegime(id: PoliticalRegimeId) {
    setActiveRegimes((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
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
            <div className="section-label"><span>MAP LAYER</span><span className="layer-active"><Layers3 size={12} /> {activeRegimes.length ? "POLITICAL REGIME" : "ARCHETYPES"}</span></div>
            <div className="layer-picker" aria-label="Current map layer"><span>{activeRegimes.length ? `Political regime · V-Dem ${politicalRegimeYear}` : "Economic archetypes"}</span><Layers3 size={13} /></div>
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
            <div className="section-label future-dimensions"><span>OTHER DIMENSIONS</span><span className="coming-label">IN DEVELOPMENT</span></div>
            {["Economic system", "Productive structure"].map((label) => <button className="dimension-row" key={label} disabled><span>{label}</span><ChevronDown size={14} /></button>)}
          </div>
          <button className="reset-button" onClick={() => { setActive([]); setActiveRegimes([]); setSearch(""); setSelected(null); }}><RotateCcw size={13} /> Reset view and filters</button>
          <div className="sidebar-foot"><span className="tiny-globe">◎</span><span>Classification is analytical.<br />Explore the <a href="#methodology">methodology ↗</a></span></div>
        </aside>

        <section className="map-stage" aria-label="World map and geographic exploration">
          <WorldMap selectedId={selected?.id ?? null} activeArchetypes={active} activeRegimes={activeRegimes} onSelect={(id, name) => setSelected({ id, name })} />
          <div className="map-topline"><span><span className="tiny-rule" /> WORLD / {activeRegimes.length ? "POLITICAL REGIMES" : "ECONOMIC SYSTEMS"}</span><span>MAP 01 <b>—</b> {activeRegimes.length ? `V-DEM · ${politicalRegimeYear}` : "10 ARCHETYPES"}</span></div>
          <div className="map-caption"><span className="caption-index">01</span><span><b>One world, many economies.</b><small>Patterns emerge when we look across borders.</small></span></div>
          <div className="map-tools"><button onClick={() => setSelected(null)} title="Return to global view"><Globe2 size={15} /></button></div>
          <div className="map-attribution">BOUNDARIES: NATURAL EARTH · 1:10M · SIMPLIFIED</div>
          {selected && selectedEntity && <CountryPanel entity={selectedEntity} onClose={() => setSelected(null)} />}
          <div className="map-footer"><span><i /> {matchingCount} {active.length || activeRegimes.length ? "MATCHING ENTITIES" : "BOUNDARIES"}</span><span>ARCHETYPES {classificationCoverage} <b>·</b> PROVISIONAL</span><span>REFERENCE: {activeRegimes.length ? `V-DEM · ${politicalRegimeYear}` : "—"}</span></div>
        </section>
      </section>
      <footer className="page-footer" id="methodology"><span>WORLD ECONOMIC ATLAS <span className="footer-sep">/</span> A PROJECT IN PROGRESS</span><span>Clearer ways to see how economies work.</span></footer>
    </main>
  );
}

function CountryPanel({ entity, onClose }: { entity: GeographicEntity; onClose: () => void }) {
  const classification = economicClassificationByEntityId.get(entity.neId);
  const archetype = classification ? archetypes[classification.primaryArchetype] : null;
  const regimeId = politicalRegimeByEntityId.get(entity.neId);
  const regime = regimeId ? politicalRegimes[regimeId] : null;
  const parent = entity.parentId === null ? null : countryById.get(String(entity.parentId));
  const kindLabel: Record<GeographicEntity["kind"], string> = {
    "sovereign-state": "Sovereign state",
    "dependent-territory": "Territory",
    "special-administrative-region": "Special administrative region",
    other: "Other geographic entity",
  };
  return (
    <aside className="country-panel" aria-label={`${entity.name} profile`}>
      <div className="panel-top"><span>GEOGRAPHIC PROFILE <b>·</b> {entity.iso3 ?? `NE ${entity.neId}`}</span><button onClick={onClose} aria-label="Close profile"><X size={16} /></button></div>
      <div className="profile-title"><span className="profile-kicker">GEOGRAPHIC PROFILE</span><h2>{entity.name}</h2><p>{kindLabel[entity.kind]}{parent ? <> <span>·</span> Natural Earth lists under {parent.name}</> : null}</p></div>
      <div className="profile-classification regime-profile"><span className="section-label">POLITICAL REGIME · {politicalRegimeYear}</span>{regime ? <div className="profile-archetype"><i style={{ background: regime.color }} />{regime.name}</div> : <div className="unclassified"><span /> No {politicalRegimeYear} regime value in source</div>}<small className="classification-source"><a href={politicalRegimeSourceUrl} target="_blank" rel="noreferrer">{politicalRegimeSource} ↗</a></small></div>
      <div className="profile-classification"><span className="section-label">PRIMARY ECONOMIC ARCHETYPE</span>{archetype ? <div className="profile-archetype"><i style={{ background: archetype.color }} />{archetype.name}<span className="provisional-tag" title={`Reviewed ${classification?.reviewedOn}`}>{classification?.status.toUpperCase()}</span></div> : <div className="unclassified"><span /> Classification pending source review</div>}{classification && <p className="profile-summary">{classification.rationale}</p>}{classification && classification.evidence.length > 0 && <div className="classification-sources">{classification.evidence.map((item) => <a key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.source}{item.referenceYear ? ` · ${item.referenceYear}` : ""} ↗</a>)}</div>}{classification && classification.secondaryArchetypes.length > 0 && <div className="secondary-archetypes"><span>SECONDARY</span>{classification.secondaryArchetypes.map((id) => <span key={id}>{archetypes[id].name}</span>)}</div>}</div>
      <div className="profile-rule" />
      <div className="section-label indicator-label">KEY INDICATORS <span>AWAITING VERIFIED DATA</span></div>
      <div className="indicator-grid">{[["Population", "—", "no source"], ["Nominal GDP", "—", "no source"], ["GDP per capita", "—", "no source"], ["Human development", "—", "no source"]].map(([label, value, note]) => <div className="indicator" key={label}><span>{label}</span><b>{value}</b><small>{note}</small></div>)}</div>
      <div className="panel-note"><span>i</span><p>Figures will appear with their source and reference year. No values are shown until they can be verified.</p></div>
      <div className="panel-actions"><button disabled>EXPAND PROFILE <ArrowUpRight size={13} /></button><button disabled>COMPARE <ArrowDownRight size={13} /></button></div>
    </aside>
  );
}
