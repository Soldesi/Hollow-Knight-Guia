// src/components/actTabsHooks.ts
// Hooks das abas de Ato. Ficam separados do ActTabs.tsx para que aquele arquivo exporte
// apenas componentes (requisito do Fast Refresh do Vite).
import { useEffect, useMemo, useState } from "react";
import { ACTS, type Act } from "../data/silksongActs";

/** Lógica comum: ato selecionado + aviso de spoiler para atos posteriores ao da área. */
function useSpoilerGate(open: boolean, baseAct: Act, startAct: Act) {
  const [act, setAct] = useState<Act>(startAct);
  const [confirmed, setConfirmed] = useState<Act[]>([]);
  const [pending, setPending] = useState<Act | null>(null);

  // cada vez que o modal abre: volta para o ato inicial e esquece as confirmações
  useEffect(() => {
    if (open) {
      setAct(startAct);
      setConfirmed([]);
      setPending(null);
    }
  }, [open, startAct]);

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

  return { act, select, pending, confirm, cancel };
}

/**
 * Hook das abas de Ato para listas (Bosses / NPCs / Itens).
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

  const gate = useSpoilerGate(open, baseAct, baseAct);

  const visible = useMemo(
    () =>
      entries
        .map((entry, index) => ({ entry, index }))
        .filter(({ entry }) => !getAct || getAct(entry) === gate.act),
    [entries, getAct, gate.act],
  );

  return { enabled, tabs, available, visible, ...gate };
}

/**
 * Hook das abas de Ato para MAPAS: `acts` são os atos que têm imagem de mapa própria.
 * Abre na versão do mapa que corresponde ao ato da área (a mais recente que não seja
 * posterior a ele); atos posteriores pedem confirmação de spoiler.
 */
export function useActChoice(acts: Act[], open: boolean, baseAct: Act = 1) {
  const key = acts.join(",");
  const sorted = useMemo<Act[]>(
    () => (key ? (key.split(",").map(Number) as Act[]).sort((a, b) => a - b) : []),
    [key],
  );

  const startAct: Act = [...sorted].reverse().find((a) => a <= baseAct) ?? sorted[0] ?? baseAct;
  const tabs = ACTS.filter((a) => sorted.includes(a.id) && a.id >= startAct);
  const available = useMemo(() => new Set<Act>(sorted), [sorted]);

  const gate = useSpoilerGate(open, baseAct, startAct);

  return { enabled: sorted.length > 1, tabs, available, ...gate };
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
