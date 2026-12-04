// src/components/ActTabs.tsx
import { useEffect, type JSX } from "react";
import { createPortal } from "react-dom";
import type { Act } from "../data/silksongActs";
import type { ActTabsUi } from "./actTabsHooks";

function SpoilerDialog({
  act,
  onConfirm,
  onCancel,
}: {
  act: Act;
  onConfirm: () => void;
  onCancel: () => void;
}): JSX.Element {
  // Esc fecha só o aviso (e não o modal que está por baixo)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onCancel();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onCancel]);

  return createPortal(
    <div
      className="spoiler-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="spoiler-title"
      aria-describedby="spoiler-desc"
      onClick={onCancel}
    >
      <div className="spoiler-box" onClick={(e) => e.stopPropagation()}>
        <h3 id="spoiler-title">Aviso de spoiler</h3>
        <p id="spoiler-desc">
          Você está prestes a ver conteúdo do <strong>Ato {act}</strong>. Ele pode revelar
          acontecimentos importantes da história. Deseja continuar?
        </p>
        <div className="spoiler-actions">
          <button type="button" className="spoiler-cancel" onClick={onCancel} autoFocus>
            Voltar
          </button>
          <button type="button" className="spoiler-confirm" onClick={onConfirm}>
            Ver Ato {act}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function ActTabs({ ui }: { ui: ActTabsUi }): JSX.Element {
  return (
    <>
      <div className="act-tabs" role="tablist" aria-label="Atos do jogo">
        {ui.tabs.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={ui.act === a.id}
            className={`act-tab ${ui.act === a.id ? "active" : ""}`}
            disabled={!ui.available.has(a.id) && ui.act !== a.id}
            onClick={() => ui.select(a.id)}
          >
            {a.label}
          </button>
        ))}
      </div>

      {ui.pending !== null && (
        <SpoilerDialog act={ui.pending} onConfirm={ui.confirm} onCancel={ui.cancel} />
      )}
    </>
  );
}
