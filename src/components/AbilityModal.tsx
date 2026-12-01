// src/components/AbilityModal.tsx
import { useEffect, useState } from "react";
import type { Ability } from "../types";

export default function AbilityModal({ open, abilities, startIndex = 0, onClose }: { open: boolean; abilities: Ability[]; startIndex?: number; onClose: () => void }) {
  const [index, setIndex] = useState(startIndex);

  useEffect(() => {
    setIndex(startIndex);
  }, [startIndex, open]);

  if (!open || !abilities || abilities.length === 0) return null;

  const ability = abilities[index];

  return (
    <div className="boss-modal-overlay" role="dialog" aria-modal="true" aria-label={`Habilidade: ${ability.name}`}>
      <div className="boss-modal" style={{ width: "min(850px, 95%)" }}>
        <button className="boss-modal-close" aria-label="Fechar" onClick={onClose}>✕</button>

        <div className="boss-modal-content">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

            <div className="ability-modal-image-wrap">
              <img
                src={ability.image}
                alt={ability.name}
                onError={(e) => (e.currentTarget as HTMLImageElement).src = `https://via.placeholder.com/320?text=${encodeURIComponent(ability.name)}`}
              />
            </div>
          </div>

          <div className="boss-modal-body">
            <h3 className="boss-modal-title">{ability.name}</h3>
            <div className="boss-modal-desc">
              {Array.isArray(ability.description)
                ? ability.description.map((p, i) => (
                    <p key={i} style={{ margin: 0 }}>{p}</p>
                  ))
                : ability.description?.split(/\n\s*\n/).map((p, i) => (
                    <p key={i} style={{ margin: 0 }}>{p}</p>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
