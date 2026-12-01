// src/components/ActTabs.tsx
import { useEffect, useMemo, useState, type JSX } from "react";
import { ACTS, type Act } from "../data/silksongActs";

/**
 * Hook das abas de Ato.
 * - getAct indefinido  => abas desligadas (Hollow Knight): todas as entradas aparecem.
 * - getAct definido    => mostra só as entradas do ato selecionado.
 * Ao abrir o modal, começa no menor ato que tenha conteúdo (evita spoiler).
 */
export function useActTabs<T>(
  entries: T[],
  getAct: ((entry: T) => Act) | undefined,
  open: boolean,
) {
  const enabled = typeof getAct === "function";

  const available = useMemo(() => {
    const set = new Set<Act>();
    if (getAct) entries.forEach((e) => set.add(getAct(e)));
    return set;
  }, [entries, getAct]);

  const first: Act = ACTS.find((a) => available.has(a.id))?.id ?? 1;
  const [act, setAct] = useState<Act>(first);

  // ao abrir (ou quando o conteúdo muda), volta para o primeiro ato com conteúdo
  useEffect(() => {
    if (open) setAct(first);
  }, [open, first]);

  // se o ato atual ficou sem conteúdo, troca para outro
  useEffect(() => {
    if (enabled && !available.has(act)) setAct(first);
  }, [enabled, available, act, first]);

  const visible = useMemo(
    () =>
      entries
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry }) => !getAct || getAct(entry) === act),
    [entries, getAct, act],
  );

  return { enabled, act, setAct, available, visible };
}

type TabsProps = {
  act: Act;
  available: Set<Act>;
  onChange: (act: Act) => void;
};

export default function ActTabs({ act, available, onChange }: TabsProps): JSX.Element {
  return (
    <>
      <div className="act-tabs" role="tablist" aria-label="Atos do jogo">
        {ACTS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={act === a.id}
            className={`act-tab ${act === a.id ? "active" : ""}`}
            disabled={!available.has(a.id)}
            onClick={() => onChange(a.id)}
            title={available.has(a.id) ? a.label : `${a.label}: nada por aqui`}
          >
            {a.label}
          </button>
        ))}
      </div>
      {act > 1 && (
        <div className="act-warning">Esta aba pode conter spoilers do Ato {act}.</div>
      )}
    </>
  );
}
