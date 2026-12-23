// src/components/AreaDetail.tsx
import { useCallback, useEffect, useState } from "react";
import type { Area, Ability } from "../types";
import { getAreaAct, getEntryAct, type Act } from "../data/silksongActs";
import {
  AREA_ITEMS_MAPS,
  AREA_MAP_ACTS,
  ITEMS_MAP_VERSIONS,
  SILKSONG_MAP_ICON,
  getActMapSrc,
  getItemsMapSrc,
  itemsMapWarning,
  type ItemsMapVersion,
} from "../data/silksongMaps";
import { AREAS } from "../data/areas";
import { ISLANDS_SECTION, SILKSONG_AREAS } from "../data/silksongAreas";
import BossModal from "./BossModal";
import NPCModal from "./NPCModal";
import { placeholderSrc } from "../utils/placeholder";
import ItemsModal from "./ItensModal";
import DesejosModal from "./DesejosModal";
import AbilityModal from "./AbilityModal";
import IlhasModal from "./IlhasModal";
import LinheirosModal from "./LinheirosModal";
import { REELBUGS_AREA_ID } from "../data/silksongReelbugs";
import MapModal from "./ModalMap";
import ActTabs from "./ActTabs";
import ItemsMapChoice from "./ItemsMapChoice";
import { useActChoice } from "./actTabsHooks";
import ActNotes, { type ActNote } from "./ActNotes";
import "./act-notes.css";

type Props = {
  area: Area | null;
  onPrev?: () => void;
  onNext?: () => void;
  onOpenMap?: (src: string | null, title?: string) => void;
  onOpenArea?: (areaId: string) => void; // quando uma subárea for clicada
  /** Liga as abas de Ato (1/2/3) nos modais de Bosses, NPCs, Itens e Mapa (Silksong). */
  showActs?: boolean;
};

function renderParagraphs(desc?: string | string[]) {
  if (!desc) return null;
  if (Array.isArray(desc)) {
    return desc.map((p, i) => (
      <p key={i} style={{ margin: "0 0 12px 0", lineHeight: 1.6 }}>
        {p}
      </p>
    ));
  }
  return desc
    .split(/\n\s*\n/)
    .map((p, i) => (
      <p key={i} style={{ margin: "0 0 12px 0", lineHeight: 1.6 }}>
        {p}
      </p>
    ));
}

export default function AreaDetail({ area, onPrev, onNext, onOpenMap, onOpenArea, showActs = false }: Props) {
  const [openBossIndex, setOpenBossIndex] = useState<number | null>(null);

  // NPC modal state
  const [npcOpen, setNpcOpen] = useState(false);
  const [npcStart, setNpcStart] = useState<number>(0);

  // ITENS modal state
  const [itemsOpen, setItemsOpen] = useState(false);

  // DESEJOS modal state (só Silksong)
  const [wishesOpen, setWishesOpen] = useState(false);

  // HABILIDADES / MAGIAS
  const [abilityOpen, setAbilityOpen] = useState(false);
  const [abilityStart, setAbilityStart] = useState(0);

  // BRASÕES (Silksong) — mesmo modal das habilidades
  const [crestOpen, setCrestOpen] = useState(false);
  const [crestStart, setCrestStart] = useState(0);

  // MAPA com abas de Ato (só Silksong, quando a área tem mapas diferentes por ato)
  const [actMapOpen, setActMapOpen] = useState(false);

  // ITENS-MAPA (Silksong): pop-up que escolhe entre o mapa dos Atos 1/2 e o do Ato 3
  const [itemsMapChoiceOpen, setItemsMapChoiceOpen] = useState(false);

  // ILHAS (Baía de Fiarlongo — Sea of Sorrow)
  const [islandsOpen, setIslandsOpen] = useState(false);

  // LINHEIROS (Mansão Rompessal — Mar da Mágoa)
  const [reelbugsOpen, setReelbugsOpen] = useState(false);

  const areaId = area?.id ?? "";
  const actOf = useCallback(
    (entry: { name?: string; title?: string; act?: Act }) => getEntryAct(areaId, entry),
    [areaId],
  );
  const getAct = showActs ? actOf : undefined;
  const baseAct = showActs ? getAreaAct(areaId) : undefined;

  const mapActs = showActs ? AREA_MAP_ACTS[areaId] ?? [] : [];
  const mapChoice = useActChoice(mapActs, actMapOpen, baseAct ?? 1);
  const hasActMaps = showActs && mapChoice.enabled;

  useEffect(() => {
    // quando a área muda, feche modais abertos
    setOpenBossIndex(null);
    setNpcOpen(false);
    setNpcStart(0);
    setItemsOpen(false);
    setWishesOpen(false);
    setAbilityOpen(false);
    setAbilityStart(0);
    setCrestOpen(false);
    setReelbugsOpen(false);
    setCrestStart(0);
    setActMapOpen(false);
    setItemsMapChoiceOpen(false);
    setIslandsOpen(false);
  }, [area?.id]);

  if (!area) {
    return (
      <section className="detail" aria-label="Detalhes da área">
        <div style={{ fontSize: 18, color: "var(--muted)" }}>
          Selecione uma área à esquerda para ver detalhes.
        </div>
      </section>
    );
  }

  const bosses = area.bosses ?? [];
  const npcs = (area as any).npcs ?? []; // se tipou Area com npcs, remova o any
  const items = area.items ?? [];
  const wishes = area.wishes ?? [];

  // Habilidades / magias (se o tipo Area não tiver abilities, usamos any)
  const abilities: Ability[] = (area as any).abilities ?? [];
  const crests: Ability[] = area.crests ?? [];

  // Encontra áreas secundárias cujo parent === area.id (nos dados do jogo certo: Silksong ou Hollow Knight)
  const gameAreas: Area[] = showActs ? SILKSONG_AREAS : AREAS;
  const secondaryAreas = gameAreas.filter((a) => a.secondary === true && a.parent === area.id);
  // Numa área secundária: a área principal dela, para voltar (como nas ilhas)
  const secondaryParent = area.secondary ? gameAreas.find((a) => a.id === area.parent) : undefined;

  // Ilhas: na área principal (Baía de Fiarlongo) e também dentro de cada ilha, para trocar de ilha
  const islandsParentId = area.island ? area.parent : area.id;
  const islandsParent = area.island ? gameAreas.find((a) => a.id === area.parent) : area;
  const islands = gameAreas.filter((a) => a.island === true && a.parent === islandsParentId);

  // Ícone do botão de mapa: o Silksong tem o seu próprio
  const mapIcon = showActs ? SILKSONG_MAP_ICON : "/Hollow-Knight-Guia/imagens/Mapas/Icone-mapa.jpg";

  /* ---------- Boss modal handlers ---------- */
  function openBossAt(index: number) {
    if (!bosses || bosses.length === 0) return;
    const idx = Math.max(0, Math.min(index, bosses.length - 1));
    setOpenBossIndex(idx);
  }

  function closeBossModal() {
    setOpenBossIndex(null);
  }

  /* ---------- NPC modal handlers ---------- */
  function openNPCAt(index = 0) {
    if (!npcs || npcs.length === 0) return;
    const idx = Math.max(0, Math.min(index, npcs.length - 1));
    setNpcStart(idx);
    setNpcOpen(true);
  }

  function closeNPC() {
    setNpcOpen(false);
    setNpcStart(0);
  }

  /* ---------- ITEMS handlers ---------- */
  function openItems() {
    if (!items || items.length === 0) return;
    setItemsOpen(true);
  }

  function closeItems() {
    setItemsOpen(false);
  }

  /* ---------- ABILITIES handlers ---------- */
  function openAbilityAt(index = 0) {
    if (!abilities || abilities.length === 0) return;
    const idx = Math.max(0, Math.min(index, abilities.length - 1));
    setAbilityStart(idx);
    setAbilityOpen(true);
  }

  function closeAbility() {
    setAbilityOpen(false);
    setAbilityStart(0);
  }

  function openCrestAt(index = 0) {
    if (crests.length === 0) return;
    setCrestStart(Math.max(0, Math.min(index, crests.length - 1)));
    setCrestOpen(true);
  }

  /** Entrada de um ato posterior ao da área (Silksong): o card aparece borrado. */
  function isSpoiler(ab: Ability): boolean {
    return baseAct !== undefined && ab.act !== undefined && ab.act > baseAct;
  }

  /** Caixa de cards (Habilidades / Brasões) embaixo da imagem, igual à das áreas secundárias. */
  function renderAbilityBox(title: string, list: Ability[], onOpen: (index: number) => void) {
    if (list.length === 0) return null;
    return (
      <div className="secondary-box">
        <div className="secondary-title">
          <strong>{title}</strong>
        </div>

        <div className="secondary-list">
          {list.map((ab, i) => {
            const spoiler = isSpoiler(ab);
            return (
              <button
                key={ab.id ?? `${ab.name}-${i}`}
                className={`secondary-card compact ability-card ${spoiler ? "ability-card--spoiler" : ""}`}
                onClick={() => onOpen(i)}
                title={spoiler ? `Contém spoiler do Ato ${ab.act}` : ab.name}
              >
                <img
                  src={ab.image}
                  alt={spoiler ? "" : ab.name}
                  className="secondary-thumb ability-thumb"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    img.onerror = null;
                    img.src = placeholderSrc(ab.name, 120, 120);
                  }}
                />
                <div className="secondary-meta">
                  <div className="secondary-name">{spoiler ? `Spoiler · Ato ${ab.act}` : ab.name}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------- ITENS-MAPA (Silksong) ---------- */
  const itemsMapVersions: ItemsMapVersion[] =
    showActs && area.map ? AREA_ITEMS_MAPS[area.id] ?? [] : [];

  function showItemsMap(version: ItemsMapVersion) {
    setItemsMapChoiceOpen(false);
    if (!area?.map) return;
    onOpenMap?.(
      getItemsMapSrc(area.map, version),
      `${area.name} — mapa dos itens (${ITEMS_MAP_VERSIONS[version].label})`,
    );
  }

  function openItemsMap() {
    // uma versão só e sem spoiler: abre direto; senão, pergunta qual versão mostrar
    const [only] = itemsMapVersions;
    if (itemsMapVersions.length === 1 && !itemsMapWarning(only, baseAct ?? 1, area?.id)) {
      showItemsMap(only);
      return;
    }
    setItemsMapChoiceOpen(true);
  }

  /* ---------- MAP handler ---------- */
  function openAreaMap() {
    if (hasActMaps) {
      // mapas diferentes por ato: abre o modal com abas
      setActMapOpen(true);
      return;
    }
    onOpenMap?.(area?.map ?? null, `${area?.name} — mapa`);
  }

  return (
    <>
      <section className="detail" aria-label={`Detalhes: ${area.name}`}>
        {/* LEFT COLUMN: imagem + áreas secundárias (embaixo da imagem) */}
        <div className="detail-left">
          <img
            src={area.image}
            alt={area.name}
            className="detail-img"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = placeholderSrc(area.name, 1200, 720);
            }}
          />

          {/* Container que agrupa Áreas secundárias e Habilidades lado a lado */}
          {(secondaryAreas.length > 0 || secondaryParent || islands.length > 0 || abilities.length > 0 || crests.length > 0) && (
            <div
              className="secondary-row"
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                flexWrap: "wrap",
                marginTop: -8,
              }}
            >
              {/* Envolva as duas caixas em um wrapper com a nova classe */}
              <div className="secondaries-row">

                {/* Áreas secundárias */}
                {secondaryAreas.length > 0 && (
                  <div className="secondary-box">
                    <div className="secondary-title">
                      <strong>Áreas secundárias</strong>
                    </div>

                    <div className="secondary-list">
                      {secondaryAreas.map((s) => (
                        <button
                          key={s.id}
                          className="secondary-card compact"
                          onClick={() => {
                            if (onOpenArea) {
                              onOpenArea(s.id);
                            } else {
                              console.warn(
                                "onOpenArea não foi passado para AreaDetail — passe (id) => setSelectedId(id) no componente pai"
                              );
                            }
                          }}
                          title={s.name}
                        >
                          <img
                            src={s.image}
                            alt={s.name}
                            className="secondary-thumb"
                            onError={(e) =>
                              (e.currentTarget as HTMLImageElement).src = placeholderSrc(s.name, 120, 120)
                            }
                          />
                          <div className="secondary-meta">
                            <div className="secondary-name">{s.name}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Área secundária: card para voltar à área principal */}
                {secondaryParent && (
                  <div className="secondary-box">
                    <div className="secondary-title">
                      <strong>Área principal</strong>
                    </div>

                    <div className="secondary-list">
                      <button
                        className="secondary-card compact"
                        onClick={() => onOpenArea?.(secondaryParent.id)}
                        title={`Voltar para ${secondaryParent.name}`}
                      >
                        <img
                          src={secondaryParent.image}
                          alt=""
                          className="secondary-thumb"
                          onError={(e) =>
                            (e.currentTarget as HTMLImageElement).src = placeholderSrc(secondaryParent.name, 120, 120)
                          }
                        />
                        <div className="secondary-meta">
                          <div className="secondary-name">{secondaryParent.name}</div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Ilhas (Baía de Fiarlongo): um card que abre o modal com todas as ilhas */}
                {islands.length > 0 && (
                  <div className="secondary-box">
                    <div className="secondary-title">
                      <strong>{ISLANDS_SECTION.name}</strong>
                    </div>

                    <div className="secondary-list">
                      <button
                        className="secondary-card compact ability-card"
                        onClick={() => setIslandsOpen(true)}
                        title="Ver todas as ilhas"
                      >
                        {/* mesmo estilo dos cards de Habilidades */}
                        <img
                          src={ISLANDS_SECTION.image}
                          alt=""
                          className="secondary-thumb ability-thumb"
                          onError={(e) => {
                            const img = e.currentTarget as HTMLImageElement;
                            img.onerror = null;
                            img.src = placeholderSrc(ISLANDS_SECTION.name, 120, 120);
                          }}
                        />
                        <div className="secondary-meta">
                          <div className="secondary-name">
                            {area.island ? "Outras ilhas" : "Ver todas as ilhas"}
                          </div>
                        </div>
                      </button>

                      {area.island && islandsParent && (
                        <button
                          className="secondary-card compact"
                          onClick={() => onOpenArea?.(islandsParent.id)}
                          title={`Voltar para ${islandsParent.name}`}
                        >
                          <img
                            src={islandsParent.image}
                            alt=""
                            className="secondary-thumb"
                            onError={(e) =>
                              (e.currentTarget as HTMLImageElement).src = placeholderSrc(islandsParent.name, 120, 120)
                            }
                          />
                          <div className="secondary-meta">
                            <div className="secondary-name">{islandsParent.name}</div>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Habilidades / Magias (Silksong: Habilidades) */}
                {renderAbilityBox(showActs ? "Habilidades" : "Habilidades / Magias", abilities, openAbilityAt)}

                {/* Brasões (só Silksong) */}
                {renderAbilityBox("Brasões", crests, openCrestAt)}

              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: título, descrição, botões, hint (a "legenda") */}
        <div className="detail-body">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div className="detail-title">{area.name}</div>

            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              {onPrev && (
                <button
                  onClick={onPrev}
                  className="icon-btn icon-btn--small"
                  aria-label="Área anterior"
                  title="Área anterior"
                >
                  ◀
                </button>
              )}
              {onNext && (
                <button
                  onClick={onNext}
                  className="icon-btn icon-btn--small"
                  aria-label="Próxima área"
                  title="Próxima área"
                >
                  ▶
                </button>
              )}
            </div>
          </div>

          <div className="detail-desc" style={{ marginTop: 12, color: "var(--muted)" }}>
            {renderParagraphs(area.description)}
          </div>

          {/* Botões "Ato N": texto extra de como o local muda em atos posteriores */}
          <ActNotes
            key={area.id}
            notes={(area as { actNotes?: ActNote[] }).actNotes}
          />

          {/* BOTÕES: abrir modal de bosses / npcs / itens / mapa da área */}
          <div
            className="area-actions"
            style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}
          >
            <button
              onClick={() => openBossAt(0)}
              disabled={bosses.length === 0}
              className="btn-base bosses-btn"
              aria-disabled={bosses.length === 0}
              title="Abrir modal do primeiro boss"
            >
              Bosses
            </button>

            <button
              onClick={() => openNPCAt(0)}
              disabled={npcs.length === 0}
              className="btn-base npc-btn"
              aria-disabled={npcs.length === 0}
              title="Abrir NPCs"
            >
              NPCs
            </button>

            <button
              onClick={openItems}
              disabled={items.length === 0}
              className="btn-base items-btn"
              aria-disabled={items.length === 0}
              title="Abrir itens da área"
            >
              Itens
            </button>

            {showActs && (
              <button
                onClick={() => setWishesOpen(true)}
                disabled={wishes.length === 0}
                className="btn-base wishes-btn"
                aria-disabled={wishes.length === 0}
                title="Abrir desejos (missões) da área"
              >
                Desejos
              </button>
            )}

            {showActs && area.id === REELBUGS_AREA_ID && (
              <button
                onClick={() => setReelbugsOpen(true)}
                className="btn-base wishes-btn reelbugs-btn"
                title="Abrir a lista dos 60 Insetos de Linha"
              >
                Peixes
              </button>
            )}

            {area.map && (
              <button
                onClick={openAreaMap}
                className="btn-base area-map-btn"
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
                title={`${area.name} — mapa`}
              >
                Mapa da Área
                <img src={mapIcon} alt="Ícone do mapa" className="area-map-icon" />
              </button>
            )}
          </div>

          <div className="hint" style={{ marginTop: 18 }}>
            Clique em <strong>Bosses</strong> para abrir o modal com imagens e informações. Use <strong>NPCs</strong> para ver personagens e diálogos da área. Use <strong>Itens</strong> para ver todos os itens que aparecem aqui.{showActs && <> Em <strong>Desejos</strong> ficam as missões que podem ser aceitas na área.</>}
          </div>
        </div>
      </section>

      {/* Modais */}

      <BossModal open={openBossIndex !== null} bosses={bosses} startIndex={openBossIndex ?? 0} onClose={closeBossModal} getAct={getAct} baseAct={baseAct} />

      <NPCModal open={npcOpen} npcs={npcs} startIndex={npcStart} onClose={closeNPC} getAct={getAct} baseAct={baseAct} />

      <ItemsModal
        open={itemsOpen}
        items={items}
        onClose={closeItems}
        getAct={getAct}
        baseAct={baseAct}
        onOpenMap={(src, title) => onOpenMap?.(src, title)}
        // pega vários formatos: "map-itens", "mapItems" ou "map_itens"
        areaItemsMapSrc={(area as any)["mapItens"] ?? (area as any).mapItems ?? (area as any).map_itens ?? null}
        areaItemsMapTitle={`${area.name} — mapa dos itens`}
        onOpenItemsMap={itemsMapVersions.length > 0 ? openItemsMap : undefined}
      />

      <ItemsMapChoice
        open={itemsMapChoiceOpen}
        versions={itemsMapVersions}
        baseAct={baseAct ?? 1}
        areaId={area.id}
        onChoose={showItemsMap}
        onClose={() => setItemsMapChoiceOpen(false)}
      />

      <LinheirosModal open={reelbugsOpen} onClose={() => setReelbugsOpen(false)} />

      <IlhasModal
        open={islandsOpen}
        islands={islands}
        currentId={area.id}
        onClose={() => setIslandsOpen(false)}
        onSelect={(id) => {
          setIslandsOpen(false);
          onOpenArea?.(id);
        }}
      />

      <DesejosModal open={wishesOpen} wishes={wishes} onClose={() => setWishesOpen(false)} getAct={getAct} baseAct={baseAct} />

      {/* Ability modal - importado de ./AbilityModal.tsx */}
      <AbilityModal open={abilityOpen} abilities={abilities} startIndex={abilityStart} onClose={closeAbility} baseAct={baseAct} />

      <AbilityModal open={crestOpen} abilities={crests} startIndex={crestStart} onClose={() => setCrestOpen(false)} baseAct={baseAct} kind="Brasão" />

      {/* Mapa com abas de Ato (Silksong): .../<area>-mapa-ato1.png, -ato3.png ... */}
      {hasActMaps && area.map && (
        <MapModal
          open={actMapOpen}
          src={getActMapSrc(area.map, mapChoice.act)}
          title={`${area.name} — mapa (Ato ${mapChoice.act})`}
          onClose={() => setActMapOpen(false)}
          header={<ActTabs ui={mapChoice} />}
        />
      )}
    </>
  );
}
