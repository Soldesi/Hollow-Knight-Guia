import { useState } from "react";

export type ActNote = {
    act: 2 | 3;
    text: string[];
};

type Props = {
    notes?: ActNote[];
};

/**
 * Botões "Ato N" que revelam como o local muda em atos posteriores.
 * Use com key={area.id} para fechar o painel ao trocar de área.
 */
export default function ActNotes({ notes }: Props) {
    const [openAct, setOpenAct] = useState<number | null>(null);

    if (!notes || notes.length === 0) return null;

    const current = notes.find((n) => n.act === openAct);

    return (
        <div className="act-notes">
            <div className="act-notes-bar">
                <span className="act-notes-label">Este local muda ao longo do jogo:</span>
                <div className="act-notes-buttons" role="group" aria-label="Mudanças por ato">
                    {notes.map((n) => (
                        <button
                            key={n.act}
                            type="button"
                            className={`act-note-btn${openAct === n.act ? " active" : ""}`}
                            aria-expanded={openAct === n.act}
                            aria-controls={`act-note-panel-${n.act}`}
                            onClick={() => setOpenAct(openAct === n.act ? null : n.act)}
                        >
                            Ato {n.act}
                        </button>
                    ))}
                </div>
            </div>

            {current ? (
                <div
                    id={`act-note-panel-${current.act}`}
                    className="act-note-panel"
                    role="region"
                    aria-label={`Ato ${current.act}`}
                >
                    <div className="act-note-title">No Ato {current.act} (contém spoilers)</div>
                    {current.text.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>
            ) : (
                <div className="act-notes-hint">Toque em um ato para ler. Contém spoilers.</div>
            )}
        </div>
    );
}