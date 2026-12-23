import { useState } from "react";

export type ActNote = {
    act: 2 | 3;
    /** Texto do botão no lugar de "Ato N" (ex.: spoiler da história de uma expansão). */
    label?: string;
    text: string[];
};

type Props = {
    notes?: ActNote[];
};

/**
 * Botões "Ato N" que revelam como o local muda em atos posteriores.
 * Uma nota com `label` usa o mesmo esquema para outros spoilers (o botão mostra o rótulo).
 * Use com key={area.id} para fechar o painel ao trocar de área.
 */
export default function ActNotes({ notes }: Props) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    if (!notes || notes.length === 0) return null;

    const current = openIndex !== null ? notes[openIndex] : undefined;
    const onlyLabels = notes.every((n) => n.label);

    return (
        <div className="act-notes">
            <div className="act-notes-bar">
                <span className="act-notes-label">
                    {onlyLabels ? "Este local tem spoilers:" : "Este local muda ao longo do jogo:"}
                </span>
                <div className="act-notes-buttons" role="group" aria-label="Spoilers do local">
                    {notes.map((n, i) => (
                        <button
                            key={i}
                            type="button"
                            className={`act-note-btn${openIndex === i ? " active" : ""}`}
                            aria-expanded={openIndex === i}
                            aria-controls={`act-note-panel-${i}`}
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                        >
                            {n.label ?? `Ato ${n.act}`}
                        </button>
                    ))}
                </div>
            </div>

            {current ? (
                <div
                    id={`act-note-panel-${openIndex}`}
                    className="act-note-panel"
                    role="region"
                    aria-label={current.label ?? `Ato ${current.act}`}
                >
                    <div className="act-note-title">
                        {current.label ?? `No Ato ${current.act}`} (contém spoilers)
                    </div>
                    {current.text.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>
            ) : (
                <div className="act-notes-hint">
                    {onlyLabels ? "Toque no botão para ler. Contém spoilers." : "Toque em um ato para ler. Contém spoilers."}
                </div>
            )}
        </div>
    );
}
