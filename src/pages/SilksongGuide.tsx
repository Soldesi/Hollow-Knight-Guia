// src/pages/SilksongGuide.tsx
import { useEffect, useMemo, useState, type JSX } from "react";
import { Link } from "react-router-dom";
import AreaList from "../components/AreaList";
import AreaDetail from "../components/AreaDetail";
import MapModal from "../components/ModalMap";
import { SILKSONG_AREAS } from "../data/silksongAreas";
import type { Area } from "../types";
import "../silksong.css";

// Os dados incluem áreas principais e áreas secundárias.
type AreaWithHierarchy = Area & {
  secondary?: boolean;
  parent?: string;
};

export default function SilksongGuide(): JSX.Element {
  // Adiciona a classe do tema enquanto esta página estiver aberta.
  useEffect(() => {
    document.body.classList.add("silksong-theme");
    return () => {
      document.body.classList.remove("silksong-theme");
    };
  }, []);

  const [query, setQuery] = useState<string>("");
  const [showSecondary, setShowSecondary] = useState<boolean>(false);

  const primaryAreas = useMemo(
    () => (SILKSONG_AREAS as AreaWithHierarchy[]).filter((area) => area.secondary !== true),
    [],
  );

  const secondaryAreas = useMemo(
    () => (SILKSONG_AREAS as AreaWithHierarchy[]).filter((area) => area.secondary === true),
    [],
  );

  const baseAreas = showSecondary ? secondaryAreas : primaryAreas;

  const [selectedId, setSelectedId] = useState<string | null>(
    primaryAreas[0]?.id ?? null,
  );

  // Mantém a seleção dentro da lista ativa ao alternar entre principais e secundárias.
  useEffect(() => {
    if (!baseAreas.some((area) => area.id === selectedId)) {
      setSelectedId(baseAreas[0]?.id ?? null);
    }
  }, [baseAreas, selectedId]);

  // Pesquisa somente dentro da categoria atualmente selecionada.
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

  // Se a pesquisa esconder a área selecionada, seleciona a primeira correspondência.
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

  function closeMap() {
    setMapOpen(false);
    setMapSrc(null);
    setMapTitle(undefined);
  }

  function toggleSecondary() {
    setQuery("");
    setShowSecondary((current) => !current);
  }

  // Chamado quando o usuário clica em uma subárea dentro dos detalhes.
  function openSecondaryArea(areaId: string) {
    const exists = secondaryAreas.some((area) => area.id === areaId);
    if (!exists) return;

    setQuery("");
    setShowSecondary(true);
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
        isSecondary={showSecondary}
        generalMap={null}
      />

      <AreaDetail
        area={selected}
        onPrev={goPrev}
        onNext={goNext}
        onOpenMap={openMap}
        onOpenArea={openSecondaryArea}
        showActs
      />

      <MapModal
        open={mapOpen}
        src={mapSrc}
        title={mapTitle}
        onClose={closeMap}
      />
    </div>
  );
}
