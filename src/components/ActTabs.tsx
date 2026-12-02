// src/components/ActTabs.tsx
import { useEffect, useMemo, useState, type JSX } from "react";
import { createPortal } from "react-dom";
import { ACTS, type Act } from "../data/silksongActs";

/**
 * Hook das abas de Ato.
 * - getAct indefinido => abas desligadas (Hollow Knight): todas as entradas aparecem.
 * - baseAct = ato em que a área já é acessada. Quem está nela já passou por esse ato:
 *     • abas de atos ANTERIORES ao ato da área não aparecem;
 *     • o ato da área (e anteriores, se houver) abre sem aviso;
 *     • atos POSTERIORES pedem confirmação (pop-up de spoiler) antes de abrir.
 */
export function useActTabs<T>(
  entries: T[],
  getAct: ((entry: T) => Act) | undefined,
  open: boolean,
  baseAct: Act = 1,
) {
  const enabled = typeof getAct === "function";

  const entryActs = useMemo<Act[]>(() => (getAct ? entries.map(getAct) : []), [entries, getAct]);
  const available = useMemo(() => new Set<Act>(entryActs), [entryActs]);

  // se alguma entrada for de um ato anterior ao da área, a aba dele continua existindo
  const minAct = Math.min(baseAct, ...entryActs) as Act;
  const tabs = ACTS.filter((a) => a.id >= minAct);

  const [act, setAct] = useState<Act>(baseAct);
  const [confirmed, setConfirmed] = useState<Act[]>([]);
  const [pending, setPending] = useState<Act | null>(null);

  // cada vez que o modal abre: volta para o ato da área e esquece as confirmações
  useEffect(() => {
    if (open) {
      setAct(baseAct);
      setConfirmed([]);
      setPending(null);
    }
  }, [open, baseAct]);

  function select(next: Act) {
    if (next <= baseAct || confirmed.includes(next)) {
      setAct(next);
      return;
    }
    setPending(next); // abre o pop-up de spoiler
  }

  function confirm() {
    if (pending === null) return;
    const upTo = pending;
    setConfirmed((c) => [...c, ...ACTS.map((a) => a.id).filter((id) => id <= upTo && !c.includes(id))]);
    setAct(upTo);
    setPending(null);
  }

  function cancel() {
    setPending(null);
  }

  const visible = useMemo(
    () =>
      entries
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry }) => !getAct || getAct(entry) === act),
    [entries, getAct, act],
  );

  return { enabled, act, tabs, available, select, pending, confirm, cancel, visible };
}

export type ActTabsUi = {
  act: Act;
  tabs: { id: Act; label: string }[];
  available: Set<Act>;
  select: (act: Act) => void;
  pending: Act | null;
  confirm: () => void;
  cancel: () => void;
};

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
