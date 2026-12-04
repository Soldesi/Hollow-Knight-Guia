import type { ReactNode } from "react";
import { placeholderSrc } from "../utils/placeholder";

type Props = {
  open: boolean;
  src: string | null;
  title?: string;
  onClose: () => void;
  /** Conteúdo extra logo abaixo do título (ex.: abas de Ato no Silksong). */
  header?: ReactNode;
};

export default function MapModal({ open, src, title, onClose, header }: Props) {
  if (!open || !src) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--map-modal-overlay, rgba(2,6,10,0.75))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1200,
      }}
      aria-modal="true"
      role="dialog"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(900px, 94%)",
          maxHeight: "94%",
          background: "var(--map-modal-bg, linear-gradient(180deg, #130b3aff, #0f0830ff))",
          border: "var(--map-modal-border, none)",
          borderRadius: 12,
          padding: 12,
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ fontWeight: 800, color: "var(--accent)", fontSize: 16 }}>{title}</div>
          <button
            onClick={onClose}
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.04)",
              color: "var(--muted)",
              padding: "6px 10px",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Fechar
          </button>
        </div>

        {header}

        {/* o mapa sempre cabe inteiro na tela (sem rolagem), mesmo sendo bem vertical */}
        <div style={{ display: "flex", justifyContent: "center", overflow: "hidden", borderRadius: 8 }}>
          <img
            src={src}
            alt={title ?? "mapa"}
            style={{
              display: "block",
              maxWidth: "100%",
              maxHeight: `calc(94vh - ${header ? 150 : 100}px)`,
              width: "auto",
              height: "auto",
              objectFit: "contain",
              borderRadius: 8,
            }}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                placeholderSrc("Mapa não encontrado", 1200, 800);
            }}
          />
        </div>
      </div> 
    </div>
  );
}
