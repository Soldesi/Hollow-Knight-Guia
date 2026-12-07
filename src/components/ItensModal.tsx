// src/components/ItemsModal.tsx
import { type JSX, useEffect } from "react";
import type { Item, Act } from "../types";
import { placeholderSrc } from "../utils/placeholder";
import ActTabs from "./ActTabs";
import { useActTabs } from "./actTabsHooks";
import { useBodyScrollLock } from "../utils/useBodyScrollLock";

type Props = {
  open: boolean;
  items?: Item[];
  onClose?: () => void;
  /**
   * Função chamada quando o usuário clica em "Itens-mapa".
   * Recebe (src, title).
   */
  onOpenMap?: (src: string | null, title?: string) => void;

  /** Mapa exclusivo que mostra os itens (campo map-itens / mapItems / map_itens) */
  areaItemsMapSrc?: string | null;
  areaItemsMapTitle?: string;
  /**
   * Se informado, o botão "Itens-mapa" chama esta função em vez de abrir `areaItemsMapSrc`
   * (Silksong: abre o pop-up que escolhe entre o mapa dos Atos 1/2 e o do Ato 3).
   */
  onOpenItemsMap?: () => void;
  /** Se informado, mostra abas de Ato (usado no Silksong). */
  getAct?: (item: Item) => Act;
  /** Ato em que a área é acessada (abas anteriores somem; atos seguintes pedem confirmação). */
  baseAct?: Act;
};

export default function ItemsModal({
  open,
  items = [],
  onClose,
  onOpenMap,
  areaItemsMapSrc = null,
  areaItemsMapTitle = "Mapa dos itens",
  onOpenItemsMap,
  getAct,
  baseAct,
}: Props): JSX.Element | null {
  // trava o scroll do body enquanto o modal estiver aberto
  useBodyScrollLock(open);
  const tabs = useActTabs(items, getAct, open, baseAct);
  const hasItemsMap = Boolean(onOpenItemsMap || areaItemsMapSrc);

  // handler do Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose?.();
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
      aria-label="Itens da área"
    >
      <div className="boss-modal items-modal" role="document">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <h2 className="boss-modal-title" style={{ margin: 0 }}>
            Itens
          </h2>

          {/* Botão que abre o mapa (passado pelo componente pai) */}
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button
              className="btn-base"
              onClick={() =>
                onOpenItemsMap ? onOpenItemsMap() : onOpenMap?.(areaItemsMapSrc ?? null, areaItemsMapTitle)
              }
              title={hasItemsMap ? "Abrir mapa dos itens" : "Mapa dos itens não disponível"}
              aria-disabled={!hasItemsMap}
              disabled={!hasItemsMap}
              style={{ padding: "6px 10px", marginRight: 28, marginTop: -4 }}
            >
              Itens-mapa
            </button>

            <button
              className="boss-modal-close items-modal-close"
              onClick={onClose}
              aria-label="Fechar"
              style={{ padding: "6px 10px" }}
            >
              ✕
            </button>
          </div>
        </div>

        {tabs.enabled && <ActTabs ui={tabs} />}

        {/* NOTE: adicionei a classe "modal-content" para aplicar overscroll-behavior via CSS */}
        <div className="npc-list items-list modal-content">
          {items.length === 0 ? (
            <div className="empty" style={{ color: "var(--muted)" }}>
              Nenhum item registrado para esta área.
            </div>
          ) : tabs.enabled && tabs.visible.length === 0 ? (
            <div className="act-empty">Nada para mostrar neste ato.</div>
          ) : (
            tabs.visible.map(({ entry: it }) => {
              const placeholder = placeholderSrc(it.title ?? "Item", 320, 240);
              return (
                <div
                  key={it.id}
                  className="npc-card item-card"
                  style={{ display: "flex", gap: 12, marginBottom: 12 }}
                >
                  <div
                    className={`npc-image-wrap item-image-wrap${(it.images?.length ?? 0) > 1 ? " item-image-wrap--multi" : ""}`}
                    style={{ minWidth: 120 }}
                  >
                    {(it.images?.length ? it.images : [it.image ?? placeholder]).map((src, k) => (
                      <img
                        key={k}
                        src={src}
                        alt={it.title}
                        onError={(e) => ((e.currentTarget as HTMLImageElement).src = placeholder)}
                        style={{ width: 120, height: 90, objectFit: "cover", borderRadius: 6 }}
                      />
                    ))}
                  </div>

                  <div className="npc-info item-info" style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <h3 style={{ margin: 0 }}>{it.title}</h3>
                    </div>

                    <div className="npc-desc item-desc" style={{ marginTop: 8 }}>
                      {it.description ? (
                        (Array.isArray(it.description) ? it.description : String(it.description).split("\n\n")).map(
                          (p, j) => (
                            <p key={j} style={{ margin: "0 0 8px 0", lineHeight: 1.5 }}>
                              {p}
                            </p>
                          ),
                        )
                      ) : (
                        <p style={{ color: "var(--muted)", margin: 0 }}>Sem descrição disponível.</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
