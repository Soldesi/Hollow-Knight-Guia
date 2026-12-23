// src/components/LinheirosModal.tsx
// Modal "Insetos de Linha" (Mansão Rompessal — Mar da Mágoa): os 60 Insetos de Linha em grade
// (até 5 por linha), cada um com o local e a isca em destaque.
import { type JSX, useEffect } from "react";
import {
  REELBUG_LURES,
  SILKSONG_REELBUGS,
  reelbugImage,
  type ReelbugLure,
} from "../data/silksongReelbugs";
import { itemImage } from "../data/silksongItems";
import { placeholderSrc } from "../utils/placeholder";
import { useBodyScrollLock } from "../utils/useBodyScrollLock";

type Props = {
  open: boolean;
  onClose: () => void;
};

const LURE_ORDER: ReelbugLure[] = ["linhador", "lava", "sangue-vital"];

/** Ícone de cada isca na legenda (mesmas imagens da aba Itens). */
const LURE_ICON: Record<ReelbugLure, string> = {
  linhador: itemImage("isca-do-linhador"),
  lava: itemImage("isca-de-lava"),
  "sangue-vital": itemImage("isca-de-sangue-vital"),
};

export default function LinheirosModal({ open, onClose }: Props): JSX.Element | null {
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
      aria-label="Insetos de Linha"
      onClick={onClose}
    >
      <div className="boss-modal items-modal linheiros-modal" role="document" onClick={(e) => e.stopPropagation()}>
        <button className="boss-modal-close" onClick={onClose} aria-label="Fechar modal">✕</button>

        <h2 className="boss-modal-title npc-modal-title" style={{ marginBottom: "0.4rem" }}>
          Insetos de Linha ({SILKSONG_REELBUGS.length})
        </h2>
        <p className="ilhas-modal-sub">
          Pesque com o Linhador e leve as espécies a Raspão Servissal. Iscas:
        </p>
        <ul className="linheiros-lures">
          {LURE_ORDER.map((l) => (
            <li key={l} className={`linheiro-lure linheiro-lure--${l}`}>
              <img
                src={LURE_ICON[l]}
                alt=""
                aria-hidden="true"
                className="linheiro-lure-icon"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="linheiro-lure-text">
                <strong>{REELBUG_LURES[l].name}</strong>
                <span>{REELBUG_LURES[l].how}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* npc-list items-list: mesma área rolável (e mesma barra lateral) dos modais de Itens e Desejos */}
        <div className="npc-list items-list modal-content">
          <ul className="linheiros-grid">
            {SILKSONG_REELBUGS.map((r) => (
              <li key={r.id} className="linheiro-card">
                <img
                  src={reelbugImage(r.id)}
                  alt={r.name}
                  className="linheiro-thumb"
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    img.onerror = null;
                    img.src = placeholderSrc(r.name, 200, 200);
                  }}
                />
                <div className="linheiro-name">
                  <span className="ilha-num">{r.n}.</span> {r.name}
                </div>
                <p className="linheiro-desc">{r.description}</p>
                <div className="linheiro-tag">
                  <span className="linheiro-tag-label">Local</span>
                  {r.location}
                </div>
                <div className={`linheiro-tag linheiro-lure--${r.lure}`}>
                  <span className="linheiro-tag-label">Isca</span>
                  {REELBUG_LURES[r.lure].name}
                  {r.lureNote && <span className="linheiro-lure-note"> {r.lureNote}</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
