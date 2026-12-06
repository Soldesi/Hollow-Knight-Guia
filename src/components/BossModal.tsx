// src/components/BossModal.tsx
import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";
import type { Boss } from "../types";
import { placeholderSrc } from "../utils/placeholder";
import { useBodyScrollLock } from "../utils/useBodyScrollLock";
import ActTabs from "./ActTabs";
import SpoilerCover from "./SpoilerCover";
import { useActTabs } from "./actTabsHooks";
import type { Act } from "../types";

type Props = {
  open: boolean;
  bosses?: Array<string | Boss>;
  startIndex?: number;
  onClose: () => void;
  /** Se informado, mostra abas de Ato (usado no Silksong). */
  getAct?: (boss: Boss) => Act;
  /** Ato em que a área é acessada (abas anteriores somem; atos seguintes pedem confirmação). */
  baseAct?: Act;
};

export default function BossModal({
  open,
  bosses = [],
  startIndex = 0,
  onClose,
  getAct,
  baseAct,
}: Props): JSX.Element | null {
  // hooks sempre no topo (sempre executados, em mesma ordem)
  useBodyScrollLock(open);

  // normaliza bosses (sem hooks)
  const normalized: Boss[] = bosses.map((raw) => (typeof raw === "string" ? { name: raw } : raw));
  const tabs = useActTabs(normalized, getAct, open, baseAct);
  const safeIndex = Math.max(0, Math.min(startIndex, Math.max(0, normalized.length - 1)));

  // cards com spoiler já revelados (zera sempre que o modal abre)
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set());
  useEffect(() => {
    if (open) setRevealed(new Set());
  }, [open]);

  // ref dos cards (sempre criado)
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  if (cardRefs.current.length !== normalized.length) {
    cardRefs.current = new Array(normalized.length).fill(null);
  }

  // Escape handler (hook sempre definido)
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // scrollIntoView — também um useEffect (sempre declarado)
  useEffect(() => {
    if (!open || tabs.enabled) return; // com abas, a lista começa no topo
    const target = cardRefs.current[safeIndex];
    if (!target) return;
    const t = setTimeout(() => {
      try {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch {
        target.scrollIntoView(true);
      }
    }, 50);
    return () => clearTimeout(t);
  }, [open, safeIndex, normalized.length, tabs.enabled]);

  // só retorna null *após* declarar todos os hooks
  if (!open) return null;

  return (
    <div className="boss-modal-overlay" role="dialog" aria-modal="true" aria-label="Informações dos Bosses">
      <div className="boss-modal" role="document">
        <button className="boss-modal-close" onClick={onClose} aria-label="Fechar modal">✕</button>

        <h2 className="boss-modal-title npc-modal-title" style={{ marginBottom: "1rem" }}>Bosses</h2>

        {tabs.enabled && <ActTabs ui={tabs} />}

        <div className="npc-list modal-content" style={{ overflowY: "auto" }}>
          {tabs.enabled && tabs.visible.length === 0 && (
            <div className="act-empty">Nada para mostrar neste ato.</div>
          )}
          {tabs.visible.map(({ entry: boss, index: i }) => {
            const descriptionParagraphs = boss.description
              ? (Array.isArray(boss.description) ? boss.description : String(boss.description).split("\n\n"))
              : [];

            const hidden = Boolean(boss.spoiler) && !revealed.has(i);

            return (
              <div
                key={i}
                ref={(el) => { cardRefs.current[i] = el; }}
                className={`npc-card ${!tabs.enabled && i === safeIndex ? "npc-card-active" : ""} ${hidden ? "spoiler-card" : ""}`}
              >
                {hidden && (
                  <SpoilerCover
                    text={boss.spoiler ?? ""}
                    onReveal={() => setRevealed((r) => new Set(r).add(i))}
                  />
                )}
                <div className="spoiler-card-body" aria-hidden={hidden || undefined} inert={hidden || undefined}>
                <div className="npc-image-wrap">
                  {boss.image ? (
                    <img
                      src={boss.image}
                      alt={boss.name ?? "Boss"}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          placeholderSrc(boss.name ?? "Boss", 960, 640);
                      }}
                    />
                  ) : (
                    <img
                      src={`/imagens/bosses/${encodeURIComponent(boss.name ?? "boss")}.jpg`}
                      alt={boss.name ?? "Boss"}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          placeholderSrc(boss.name ?? "Boss", 960, 640);
                      }}
                    />
                  )}
                </div>

                <div className="npc-info">
                  <h3>{boss.name}</h3>
                  <div className="npc-desc">
                    {descriptionParagraphs.length > 0 ? (
                      descriptionParagraphs.map((p, j) => <p key={j}>{p}</p>)
                    ) : (
                      <p style={{ color: "var(--muted)" }}>(Descrição não disponível)</p>
                    )}
                  </div>
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
