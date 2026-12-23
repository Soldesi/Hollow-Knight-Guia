// src/components/AreaList.tsx
import { useMemo } from "react";
import type { Area } from "../types";
import { placeholderSrc } from "../utils/placeholder";
import { SILKSONG_MAP_ICON } from "../data/silksongMaps";
import { ISLANDS_SECTION } from "../data/silksongAreas";

type AreaWithHierarchy = Area & {
  secondary?: boolean;
  parent?: string;
};

type Props = {
  areas: Area[];
  query: string;
  setQuery: (q: string) => void;
  selectedId: string | null;
  onSelect: (a: Area) => void;
  onOpenMap?: (src: string | null, title?: string) => void;
  onToggleSecondary?: () => void;
  isSecondary?: boolean;
  /** Lista das ilhas da Baía de Fiarlongo (Silksong): mostra as áreas recebidas sem filtrar. */
  isIslands?: boolean;
  /** Imagem do mapa geral. Use null para esconder o botão (ex.: Silksong). */
  generalMap?: string | null;
  /** Ícone do botão "Mapa Geral". Se omitido: o do Silksong nas páginas do Silksong, senão o do Hollow Knight. */
  mapIcon?: string;
  /** Se informado, o botão "Mapa Geral" chama esta função em vez de onOpenMap (ex.: Silksong, com abas de Ato). */
  onOpenGeneralMap?: () => void;
};

function normalizeStr(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function AreaList({
  areas,
  query,
  setQuery,
  selectedId,
  onSelect,
  onOpenMap,
  onToggleSecondary,
  isSecondary = false,
  isIslands = false,
  generalMap = "/Hollow-Knight-Guia/imagens/Mapas/Mapa-geral.jpg",
  mapIcon,
  onOpenGeneralMap,
}: Props) {
  // detecta a página do Silksong pelas imagens das áreas / do mapa geral
  const isSilksong =
    areas.some((a) => a.image?.includes("/imagens/silksong/")) ||
    Boolean(generalMap?.includes("/imagens/silksong/"));
  const generalMapIcon =
    mapIcon ?? (isSilksong ? SILKSONG_MAP_ICON : "/Hollow-Knight-Guia/imagens/Mapas/Icone-mapa.jpg");

  const normalizedQuery = query.trim();

  // O botão alterna entre as regiões principais e as áreas secundárias.
  // Não depende de o componente pai já ter filtrado o array.
  const visibleAreas = useMemo(() => {
    if (isIslands) return areas;
    return (areas as AreaWithHierarchy[]).filter((area) =>
      isSecondary ? area.secondary === true : area.secondary !== true,
    );
  }, [areas, isSecondary, isIslands]);

  const filteredAndOrdered = useMemo(() => {
    if (!normalizedQuery) return visibleAreas;

    const q = normalizeStr(normalizedQuery);
    const startsWith: Area[] = [];
    const contains: Area[] = [];

    for (const area of visibleAreas) {
      const normalizedName = normalizeStr(area.name);
      if (normalizedName.includes(q)) {
        if (normalizedName.startsWith(q)) startsWith.push(area);
        else contains.push(area);
      }
    }

    return [...startsWith, ...contains];
  }, [visibleAreas, normalizedQuery]);

  return (
    <aside className="side" aria-label="Lista de áreas">
      <div className="side-header">
        <div className="title-left">{isIslands ? ISLANDS_SECTION.name : "Áreas"}</div>
        {generalMap && (
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button
              className="map-btn"
              onClick={() =>
                onOpenGeneralMap ? onOpenGeneralMap() : onOpenMap?.(generalMap, "Mapa Geral")
              }
              title="Abrir mapa geral"
            >
              Mapa Geral
              <img
                src={generalMapIcon}
                alt=""
                style={{ width: 26, height: 26 }}
              />
            </button>
          </div>
        )}
      </div>

      <div className="search">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar..."
          aria-label="Pesquisar áreas"
        />
        <button onClick={() => setQuery("")} style={{ background: "var(--violet)" }}>
          Limpar
        </button>
      </div>

      <div className="areas-list" role="list">
        {filteredAndOrdered.map((area) => (
          <div
            key={area.id}
            className={`area-item ${selectedId === area.id ? "active" : ""}`}
            onClick={() => onSelect(area)}
            role="listitem"
            style={{ cursor: "pointer" }}
          >
            <img
              src={area.image}
              alt={area.name}
              className="area-thumb"
              onError={(event) => {
                event.currentTarget.src = placeholderSrc(area.name, 240, 160);
              }}
            />
            <div className="area-meta">
              <div className="area-name">{area.name}</div>
            </div>
          </div>
        ))}

        {filteredAndOrdered.length === 0 && (
          <div style={{ color: "var(--muted)", padding: "10px 6px" }}>
            Nenhuma área encontrada{normalizedQuery ? ` para "${normalizedQuery}"` : ""}.
          </div>
        )}
      </div>

      <div className="areas-footer">
        {onToggleSecondary && (
          <button
            onClick={onToggleSecondary}
            className={`secondary-toggle ${isSecondary || isIslands ? "active" : ""}`}
            aria-pressed={isSecondary || isIslands}
            title={isSecondary || isIslands ? "Mostrar áreas principais" : "Mostrar áreas secundárias"}
          >
            {isSecondary || isIslands ? "Mostrar áreas principais" : "Áreas secundárias"}
          </button>
        )}
        <div className="areas-tip">Dica: clique em uma área para ver detalhes à direita.</div>
      </div>
    </aside>
  );
}
