// src/components/SpoilerCover.tsx
// Capa que esconde um card com spoiler (bosses, desejos...). O card precisa da classe
// "spoiler-card" e o conteúdo escondido fica dentro de um ".spoiler-card-body".
import type { JSX } from "react";

export default function SpoilerCover({ text, onReveal }: { text: string; onReveal: () => void }): JSX.Element {
  return (
    <div className="spoiler-card-cover">
      <strong>Contém spoiler</strong>
      <span>{text}</span>
      <button type="button" className="spoiler-card-btn" onClick={onReveal}>
        Mostrar
      </button>
    </div>
  );
}
