// src/components/AbilityModal.tsx
import { useEffect, useState } from "react";
import type { Ability, Act } from "../types";
import { placeholderSrc } from "../utils/placeholder";
import SpoilerCover from "./SpoilerCover";

type Props = {
  open: boolean;
  abilities: Ability[];
  startIndex?: number;
  onClose: () => void;
  /** Silksong: ato da área. Entradas de atos posteriores abrem escondidas por um aviso de spoiler. */
  baseAct?: Act;
  /** Rótulo usado no aria-label (ex.: "Habilidade", "Brasão"). */
  kind?: string;
};

/**
 * Rótulos destacados em dourado na descrição (como "Onde aceitar:" nos Desejos).
 * Para destacar um termo novo, basta incluí-lo aqui.
 */
const HIGHLIGHT =
  /(Habilidade de Seda:|Consome (?:\d+ fios de )?Seda|Encaixes:|máximo:|É permanente|Recompensa|Obtido)/g;

function highlight(text: string) {
  return text.split(HIGHLIGHT).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="ability-tag">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function AbilityModal({ open, abilities, startIndex = 0, onClose, baseAct, kind = "Habilidade" }: Props) {
  const [index, setIndex] = useState(startIndex);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setIndex(startIndex);
    setRevealed(false);
  }, [startIndex, open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !abilities || abilities.length === 0) return null;

  const ability = abilities[index];
  const laterAct = baseAct !== undefined && ability.act !== undefined && ability.act > baseAct;
  const hidden = laterAct && !revealed;

  return (
    <div className="boss-modal-overlay" role="dialog" aria-modal="true" aria-label={hidden ? kind : `${kind}: ${ability.name}`}>
      <div className="boss-modal" style={{ width: "min(850px, 95%)" }}>
        <button className="boss-modal-close" aria-label="Fechar" onClick={onClose}>✕</button>

        <div className={`boss-modal-content ${hidden ? "spoiler-card ability-spoiler" : ""}`}>
          {hidden && (
            <SpoilerCover
              text={`Conteúdo do Ato ${ability.act}. Pode revelar acontecimentos importantes da história.`}
              onReveal={() => setRevealed(true)}
            />
          )}

          <div className="spoiler-card-body" aria-hidden={hidden || undefined} inert={hidden || undefined}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="ability-modal-image-wrap">
                <img
                  src={ability.image}
                  alt={ability.name}
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    img.onerror = null;
                    img.src = placeholderSrc(ability.name, 320, 320);
                  }}
                />
              </div>
            </div>

            <div className="boss-modal-body">
              <h3 className="boss-modal-title">{ability.name}</h3>
              <div className="boss-modal-desc">
                {(Array.isArray(ability.description)
                  ? ability.description
                  : ability.description?.split(/\n\s*\n/) ?? []
                ).map((p, i) => (
                  <p key={i} style={{ margin: 0 }}>{highlight(p)}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
