// src/components/NPCModal.tsx
import { useEffect } from "react";
import { type JSX } from "react";
import type { NPC } from "../types";
import { placeholderSrc } from "../utils/placeholder";
import { useBodyScrollLock } from "../utils/useBodyScrollLock";
import ActTabs from "./ActTabs";
import { useActTabs } from "./actTabsHooks";
import type { Act } from "../types";

type Props = {
  open: boolean;
  npcs?: NPC[]; // opcional
  startIndex?: number; // ADICIONADO: índice inicial opcional
  onClose: () => void;
  /** Se informado, mostra abas de Ato (usado no Silksong). */
  getAct?: (npc: NPC) => Act;
  /** Ato em que a área é acessada (abas anteriores somem; atos seguintes pedem confirmação). */
  baseAct?: Act;
};

export default function NPCModal({
  open,
  npcs = [],
  startIndex = 0,
  onClose,
  getAct,
  baseAct,
}: Props): JSX.Element | null {
  // trava body enquanto modal aberto
  useBodyScrollLock(open);
  const tabs = useActTabs(npcs, getAct, open, baseAct);

  // Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const safeIndex = Math.max(0, Math.min(startIndex, npcs.length - 1));

  return (
    <div className="boss-modal-overlay" role="dialog" aria-modal="true" aria-label="Informações dos NPCs">
      <div className="boss-modal" role="document">
        <button className="boss-modal-close" onClick={onClose} aria-label="Fechar NPCs">
          ✕
        </button>

        <h2 className="boss-modal-title npc-modal-title" style={{ marginBottom: "1rem" }}>
          NPCs
        </h2>

        {tabs.enabled && <ActTabs ui={tabs} />}

        {/* lista rolável */}
        <div className="npc-list modal-content">
          {tabs.enabled && tabs.visible.length === 0 && (
            <div className="act-empty">Nada para mostrar neste ato.</div>
          )}
          {tabs.visible.map(({ entry: npc, index: i }) => (
            <div key={i} className={`npc-card ${!tabs.enabled && i === safeIndex ? "npc-card-active" : ""}`}>
              <div className={`npc-image-wrap${(npc?.images?.length ?? 0) > 1 ? " npc-image-wrap--multi" : ""}`}>
                {npc?.images?.length || npc?.image ? (
                  (npc.images?.length ? npc.images : [npc.image!]).map((src, k) => (
                    <img
                      key={k}
                      src={src}
                      alt={npc?.name ?? "NPC"}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = placeholderSrc(npc?.name ?? "NPC", 320, 240);
                      }}
                    />
                  ))
                ) : (
                  <div className="npc-placeholder">Sem imagem</div>
                )}
              </div>

              <div className="npc-info">
                <h3>{npc?.name ?? "NPC"}</h3>
                <div className="npc-desc">
                  {npc?.description ? (
                    (Array.isArray(npc.description) ? npc.description : String(npc.description).split("\n\n")).map(
                      (p, j) => (
                        <p key={j}>{p}</p>
                      ),
                    )
                  ) : (
                    <p>Nenhuma informação disponível.</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
