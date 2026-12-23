// src/components/IlhasModal.tsx
// Modal "Ilhas" da Baía de Fiarlongo (expansão Sea of Sorrow): mostra todas as ilhas em cards;
// ao clicar em uma, o guia abre a ilha no formato padrão de área.
import { type JSX, useEffect } from "react";
import type { Area } from "../types";
import { placeholderSrc } from "../utils/placeholder";
import { useBodyScrollLock } from "../utils/useBodyScrollLock";
import { ISLANDS_SECTION } from "../data/silksongAreas";

type Props = {
  open: boolean;
  islands: Area[];
  /** Ilha aberta no momento (fica destacada). */
  currentId?: string;
  onSelect: (islandId: string) => void;
  onClose: () => void;
};

export default function IlhasModal({ open, islands, currentId, onSelect, onClose }: Props): JSX.Element | null {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="boss-modal-overlay items-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={ISLANDS_SECTION.name}
      onClick={onClose}
    >
      <div className="boss-modal items-modal ilhas-modal" role="document" onClick={(e) => e.stopPropagation()}>
        <button className="boss-modal-close" onClick={onClose} aria-label="Fechar modal">✕</button>

        <h2 className="boss-modal-title npc-modal-title" style={{ marginBottom: "0.4rem" }}>{ISLANDS_SECTION.name}</h2>
        <p className="ilhas-modal-sub">Escolha uma ilha para ver os detalhes.</p>

        {/* npc-list items-list: mesma área rolável (e mesma barra lateral) dos modais de Itens e Desejos */}
        <div className="npc-list items-list modal-content">
          <ul className="ilhas-grid">
            {islands.map((isl, i) => (
              <li key={isl.id}>
                <button
                  type="button"
                  className={`ilha-card ${isl.id === currentId ? "active" : ""}`}
                  onClick={() => onSelect(isl.id)}
                  title={isl.name}
                >
                  <img
                    src={isl.image}
                    alt={isl.name}
                    className="ilha-thumb"
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      img.onerror = null;
                      img.src = placeholderSrc(isl.name, 320, 180);
                    }}
                  />
                  <span className="ilha-info">
                    <span className="ilha-name">
                      <span className="ilha-num">{i + 1}.</span> {isl.name}
                    </span>
                    {isl.access && <span className="ilha-access">{isl.access}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
