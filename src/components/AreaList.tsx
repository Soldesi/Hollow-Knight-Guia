// src/components/AreaList.tsx

import { useMemo } from "react";
import type { Area } from "../types";
import { placeholderSrc } from "../utils/placeholder";

type Props = {
  areas: Area[];
  query: string;
  setQuery: (q: string) => void;
  selectedId: string | null;
  onSelect: (a: Area) => void;
  onOpenMap?: (src: string | null, title?: string) => void;
  onToggleSecondary?: () => void;
  isSecondary?: boolean;
  /** Imagem do mapa geral. Use null para esconder o botão (ex.: Silksong). */
  generalMap?: string | null;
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
  generalMap = "/Hollow-Knight-Guia/imagens/Mapas/Mapa-geral.jpg",
}: Props) {
  const normalizedQuery = query.trim();

  const filteredAndOrdered = useMemo(() => {
    if (!normalizedQuery) {
      // sem query: retorna na ordem original
      return areas;
    }

    const q = normalizeStr(normalizedQuery);

    // mantemos a ordem original: percorremos e separamos em dois arrays
    const startsWith: Area[] = [];
    const contains: Area[] = [];

    for (const a of areas) {
      const na = normalizeStr(a.name);
      if (na.includes(q)) {
        if (na.startsWith(q)) startsWith.push(a);
        else contains.push(a);
      }
    }

    return [...startsWith, ...contains];
  }, [areas, normalizedQuery]);

  return (
    <aside className="side" aria-label="Lista de áreas">
      <div className="side-header">
        <div className="title-left">Áreas</div>
        {generalMap && (
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <button
            className="map-btn"
            onClick={() => onOpenMap && onOpenMap(generalMap, "Mapa Geral")}
            title="Abrir mapa geral"
          >
            Mapa Geral
            <img
              src="/Hollow-Knight-Guia/imagens/Mapas/Icone-mapa.jpg"
              alt=""
              style={{ width: "26px", height: "26px" }}
            />
          </button>
        </div>
        )}
      </div>

      <div className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar..."
          aria-label="Pesquisar áreas"
        />
        <button onClick={() => setQuery("")} style={{ background: "var(--violet)" }}>
          Limpar
        </button>
      </div>

      <div className="areas-list" role="list">
        {filteredAndOrdered.map((a) => (
          <div
            key={a.id}
            className={`area-item ${selectedId === a.id ? "active" : ""}`}
            onClick={() => onSelect(a)}
            role="listitem"
            style={{ cursor: "pointer" }}
          >
            <img
              src={a.image}
              alt={a.name}
              className="area-thumb"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = placeholderSrc(a.name, 240, 160);
              }}
            />
            <div className="area-meta">
              <div className="area-name">{a.name}</div>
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
            className={`secondary-toggle ${isSecondary ? "active" : ""}`}
            aria-pressed={isSecondary}
            title={isSecondary ? "Mostrar áreas principais" : "Mostrar áreas secundárias"}
          >
            {isSecondary ? "Mostrar áreas principais" : "Áreas secundárias"}
          </button>
        )}

        <div className="areas-tip">Dica: clique em uma área para ver detalhes à direita.</div>
      </div>
    </aside>
  );
}
