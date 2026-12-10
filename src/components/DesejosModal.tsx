// src/components/DesejosModal.tsx
// Modal dos Desejos (missões) do Silksong: abas de Ato + desejos agrupados por categoria.
import { type JSX, useEffect, useState } from "react";
import type { Act, Wish } from "../types";
import { WISH_CATEGORIES, getWishImage } from "../data/silksongWishes";
import { placeholderSrc } from "../utils/placeholder";
import ActTabs from "./ActTabs";
import SpoilerCover from "./SpoilerCover";
import { useActTabs } from "./actTabsHooks";
import { useBodyScrollLock } from "../utils/useBodyScrollLock";

type Props = {
  open: boolean;
  wishes?: Wish[];
  onClose?: () => void;
  /** Se informado, mostra abas de Ato. */
  getAct?: (wish: Wish) => Act;
  /** Ato em que a área é acessada (abas anteriores somem; atos seguintes pedem confirmação). */
  baseAct?: Act;
};

function paragraphs(desc?: string | string[]): string[] {
  if (!desc) return [];
  return Array.isArray(desc) ? desc : desc.split("\n\n");
}

export default function DesejosModal({ open, wishes = [], onClose, getAct, baseAct }: Props): JSX.Element | null {
  useBodyScrollLock(open);
  const tabs = useActTabs(wishes, getAct, open, baseAct);

  // desejos com spoiler já revelados (zera sempre que o modal abre)
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    if (open) setRevealed(new Set());
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose?.();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const visible = tabs.visible.map((v) => v.entry);
  const groups = WISH_CATEGORIES.map((c) => ({
    ...c,
    wishes: visible.filter((w) => w.category === c.id),
  })).filter((g) => g.wishes.length > 0);

  return (
    <div className="boss-modal-overlay items-modal-overlay" role="dialog" aria-modal="true" aria-label="Desejos da área">
      <div className="boss-modal items-modal wishes-modal" role="document">
        <button className="boss-modal-close" onClick={onClose} aria-label="Fechar modal">✕</button>

        <h2 className="boss-modal-title npc-modal-title" style={{ marginBottom: "1rem" }}>Desejos</h2>

        {tabs.enabled && <ActTabs ui={tabs} />}

        <div className="npc-list items-list modal-content">
          {wishes.length === 0 ? (
            <div className="empty" style={{ color: "var(--muted)" }}>
              Nenhum desejo registrado para esta área.
            </div>
          ) : groups.length === 0 ? (
            <div className="act-empty">Nada para mostrar neste ato.</div>
          ) : (
            groups.map((g) => (
              <section key={g.id} className="wish-group" aria-label={g.label}>
                <h3 className={`wish-group-title wish-cat-${g.id}`}>
                  {g.label} <span className="wish-group-count">({g.wishes.length})</span>
                </h3>

                {g.wishes.map((w) => {
                  const hidden = Boolean(w.spoiler) && !revealed.has(w.id);
                  return (
                    <div key={w.id} className={`npc-card wish-card ${hidden ? "spoiler-card" : ""}`}>
                      {hidden && (
                        <SpoilerCover
                          text={w.spoiler ?? ""}
                          onReveal={() => setRevealed((r) => new Set(r).add(w.id))}
                        />
                      )}
                      <div className="spoiler-card-body" aria-hidden={hidden || undefined} inert={hidden || undefined}>
                        {!w.noIcon && (
                          <div className="wish-image-wrap">
                            <img
                              src={getWishImage(w)}
                              alt={g.label}
                              onError={(e) => {
                                const img = e.currentTarget as HTMLImageElement;
                                img.onerror = null;
                                img.src = placeholderSrc(g.label, 160, 160);
                              }}
                            />
                          </div>
                        )}
                        <div className="npc-info wish-info">
                          <h4 className="wish-title">{w.title}</h4>
                          {w.giver && (
                            <p className="wish-meta">
                              <strong>Onde aceitar:</strong> {w.giver}
                            </p>
                          )}
                          <div className="npc-desc">
                            {paragraphs(w.description).map((p, j) => (
                              <p key={j}>{p}</p>
                            ))}
                          </div>
                          {w.reward && (
                            <p className="wish-reward">
                              <strong>Recompensa:</strong> {w.reward}
                            </p>
                          )}
                        </div>
                        {w.items && w.items.length > 0 ? (
                          <ul className="wish-items-thumbs" aria-label="Itens pedidos">
                            {w.items.map((it) => (
                              <li key={it.name} title={it.name}>
                                <img
                                  src={it.image}
                                  alt={it.name}
                                  onError={(e) => {
                                    const img = e.currentTarget as HTMLImageElement;
                                    img.onerror = null;
                                    img.src = placeholderSrc(it.name, 80, 80);
                                  }}
                                />
                              </li>
                            ))}
                          </ul>
                        ) : w.itemImage && (
                          <figure className="wish-item-wrap">
                            <img
                              src={w.itemImage}
                              alt={w.itemName ?? "Item do desejo"}
                              onError={(e) => {
                                const img = e.currentTarget as HTMLImageElement;
                                img.onerror = null;
                                img.src = placeholderSrc(w.itemName ?? "Item", 160, 160);
                              }}
                            />
                            {w.itemName && <figcaption>{w.itemName}</figcaption>}
                          </figure>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
