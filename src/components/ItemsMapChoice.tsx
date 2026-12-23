// src/components/ItemsMapChoice.tsx
// Pop-up do botão "Itens-mapa" (Silksong): escolhe entre o mapa de itens dos Atos 1/2 e o do Ato 3,
// avisando quais versões podem ter spoilers.
import { useEffect, type JSX } from "react";
import { createPortal } from "react-dom";
import type { Act } from "../data/silksongActs";
import { ITEMS_MAP_VERSIONS, itemsMapWarning, type ItemsMapVersion } from "../data/silksongMaps";

type Props = {
  open: boolean;
  versions: ItemsMapVersion[];
  /** Ato em que a área é acessada: versões de atos até ele não mostram aviso. */
  baseAct: Act;
  /** Id da área (algumas áreas têm o mapa "ato1-2" só com itens do Ato 1, sem aviso). */
  areaId?: string;
  onChoose: (version: ItemsMapVersion) => void;
  onClose: () => void;
};

export default function ItemsMapChoice({ open, versions, baseAct, areaId, onChoose, onClose }: Props): JSX.Element | null {
  // Esc fecha só este pop-up (e não o modal de Itens que está por baixo)
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="spoiler-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="items-map-choice-title"
      onClick={onClose}
    >
      <div className="spoiler-box items-map-choice" onClick={(e) => e.stopPropagation()}>
        <h3 id="items-map-choice-title">Mapa dos itens</h3>
        <p>Escolha qual versão do mapa você quer ver:</p>

        <div className="items-map-options">
          {versions.map((v) => {
            const warning = itemsMapWarning(v, baseAct, areaId);
            return (
              <button
                key={v}
                type="button"
                className={`items-map-option ${warning ? "has-spoiler" : ""}`}
                onClick={() => onChoose(v)}
              >
                <span className="items-map-option-title">{ITEMS_MAP_VERSIONS[v].label}</span>
                <span className="items-map-option-note">
                  {warning ? <>⚠ {warning}</> : "Sem spoilers para esta área."}
                </span>
              </button>
            );
          })}
        </div>

        <div className="spoiler-actions">
          <button type="button" className="spoiler-cancel" onClick={onClose} autoFocus>
            Voltar
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
