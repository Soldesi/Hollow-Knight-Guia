// src/pages/SilksongGuide.tsx
import { useEffect, useMemo, useState, type JSX } from "react";
import { Link } from "react-router-dom";
import AreaList from "../components/AreaList";
import AreaDetail from "../components/AreaDetail";
import MapModal from "../components/ModalMap";
import ActTabs from "../components/ActTabs";
import { useActChoice } from "../components/actTabsHooks";
import { SILKSONG_AREAS, SILKSONG_IMAGES } from "../data/silksongAreas";
import { GENERAL_MAP_ACTS, getActMapSrc } from "../data/silksongMaps";
import type { Area } from "../types";
import "../silksong.css";

// Os dados incluem áreas principais, áreas secundárias e as ilhas da Baía de Fiarlongo.
type AreaWithHierarchy = Area & {
  secondary?: boolean;
  island?: boolean;
  parent?: string;
};

/** Qual lista aparece à esquerda. As ilhas só entram pela Baía de Fiarlongo (modal "Ilhas"). */
type ListMode = "principal" | "secundaria" | "ilhas";

export default function SilksongGuide(): JSX.Element {
  useEffect(() => {
    document.body.classList.add("silksong-theme");
    return () => {
      document.body.classList.remove("silksong-theme");
    };
  }, []);

  const [query, setQuery] = useState<string>("");
  const [listMode, setListMode] = useState<ListMode>("principal");

  const primaryAreas = useMemo(
    () =>
      (SILKSONG_AREAS as AreaWithHierarchy[]).filter(
        (area) => area.secondary !== true && area.island !== true,
      ),
    [],
  );

  const secondaryAreas = useMemo(
    () => (SILKSONG_AREAS as AreaWithHierarchy[]).filter((area) => area.secondary === true),
    [],
  );

  const islandAreas = useMemo(
    () => (SILKSONG_AREAS as AreaWithHierarchy[]).filter((area) => area.island === true),
    [],
  );

  const baseAreas =
    listMode === "secundaria" ? secondaryAreas : listMode === "ilhas" ? islandAreas : primaryAreas;

  const [selectedId, setSelectedId] = useState<string | null>(
    primaryAreas[0]?.id ?? null,
  );

  useEffect(() => {
    if (!baseAreas.some((area) => area.id === selectedId)) {
      setSelectedId(baseAreas[0]?.id ?? null);
    }
  }, [baseAreas, selectedId]);

  const filtered = useMemo(() => {
    if (!query.trim()) return baseAreas;

    const q = query.toLowerCase().trim();

    return baseAreas.filter((area) => {
      const nameMatch = area.name.toLowerCase().includes(q);

      let descText = "";
      if (Array.isArray(area.description)) {
        descText = area.description.join(" ").toLowerCase();
      } else if (typeof area.description === "string") {
        descText = area.description.toLowerCase();
      }

      const descMatch = descText.includes(q);
      const extraText = [...(area.bosses ?? []), ...(area.npcs ?? [])]
        .map((entry) => (typeof entry === "string" ? entry : entry.name))
        .join(" ")
        .toLowerCase();

      return nameMatch || descMatch || extraText.includes(q);
    });
  }, [baseAreas, query]);

  useEffect(() => {
    if (!filtered.some((area) => area.id === selectedId)) {
      setSelectedId(filtered[0]?.id ?? null);
    }
  }, [filtered, selectedId]);

  const selected = useMemo(
    () => filtered.find((area) => area.id === selectedId) ?? null,
    [filtered, selectedId],
  );

  const onSelect = (area: Area) => setSelectedId(area.id);

  const currentIndex = filtered.findIndex((area) => area.id === selectedId);

  const goPrev = () => {
    if (currentIndex > 0) {
      setSelectedId(filtered[currentIndex - 1].id);
    }
  };

  const goNext = () => {
    if (currentIndex >= 0 && currentIndex < filtered.length - 1) {
      setSelectedId(filtered[currentIndex + 1].id);
    }
  };

  const [mapOpen, setMapOpen] = useState(false);
  const [mapSrc, setMapSrc] = useState<string | null>(null);
  const [mapTitle, setMapTitle] = useState<string | undefined>(undefined);

  function openMap(src: string | null, title?: string) {
    if (!src) return;
    setMapSrc(src);
    setMapTitle(title);
    setMapOpen(true);
  }

  // MAPA GERAL com abas de Ato (Ato 2 e 3 pedem confirmação de spoiler, como nos mapas das áreas)
  const [generalMapOpen, setGeneralMapOpen] = useState(false);
  const generalMapChoice = useActChoice(GENERAL_MAP_ACTS, generalMapOpen, 1);
  const generalMapBase = SILKSONG_IMAGES.map("mapa-geral");
  // o mapa do Ato 2 vale para os Atos 1 e 2: a aba aparece como "Ato 1/2"
  const generalMapLabel = (act: number) => (act === 2 ? "Ato 1/2" : `Ato ${act}`);
  const generalMapTabs = {
    ...generalMapChoice,
    tabs: generalMapChoice.tabs.map((t) => ({ ...t, label: generalMapLabel(t.id) })),
  };

  function closeMap() {
    setMapOpen(false);
    setMapSrc(null);
    setMapTitle(undefined);
  }

  function toggleSecondary() {
    setQuery("");
    // na lista de ilhas, o botão volta para as áreas principais
    setListMode((current) => (current === "principal" ? "secundaria" : "principal"));
  }

  /** Abre uma área clicada no detalhe (área secundária, ilha ou a área principal das ilhas). */
  function openArea(areaId: string) {
    let mode: ListMode | null = null;
    if (secondaryAreas.some((area) => area.id === areaId)) mode = "secundaria";
    else if (islandAreas.some((area) => area.id === areaId)) mode = "ilhas";
    else if (primaryAreas.some((area) => area.id === areaId)) mode = "principal";
    if (!mode) return;

    setQuery("");
    setListMode(mode);
    setSelectedId(areaId);
  }

  return (
    <div className="app silksong-body">
      <header className="header silksong-panel" style={{ alignItems: "center" }}>
        <div>
          <div className="title silksong-title">Silksong</div>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <button
              className="map-btn map-btn--secondary"
              title="Voltar ao guia Hollow Knight"
            >
              Hollow Knight
            </button>
          </Link>
        </div>
      </header>

      <AreaList
        areas={filtered}
        query={query}
        setQuery={setQuery}
        selectedId={selectedId}
        onSelect={onSelect}
        onOpenMap={openMap}
        onToggleSecondary={toggleSecondary}
        isSecondary={listMode === "secundaria"}
        isIslands={listMode === "ilhas"}
        generalMap={generalMapBase}
        onOpenGeneralMap={() => setGeneralMapOpen(true)}
      />

      <AreaDetail
        area={selected}
        onPrev={goPrev}
        onNext={goNext}
        onOpenMap={openMap}
        onOpenArea={openArea}
        showActs
      />

      <MapModal
        open={mapOpen}
        src={mapSrc}
        title={mapTitle}
        onClose={closeMap}
      />

      <MapModal
        open={generalMapOpen}
        src={getActMapSrc(generalMapBase, generalMapChoice.act)}
        title={`Mapa Geral (${generalMapLabel(generalMapChoice.act)})`}
        onClose={() => setGeneralMapOpen(false)}
        header={<ActTabs ui={generalMapTabs} />}
      />
    </div>
  );
}
