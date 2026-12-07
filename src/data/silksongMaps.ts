// src/data/silksongMaps.ts
// Configuração dos mapas do Silksong (ícone e mapas que mudam conforme o ato).
//
// Os arquivos ficam em public/imagens/silksong/mapas/ e seguem este padrão:
//   <area>-mapa.png          -> mapa único (não muda com o ato)
//   <area>-mapa-ato1.png     -> mapa do Ato 1
//   <area>-mapa-ato2.png     -> mapa do Ato 2   (se existir)
//   <area>-mapa-ato3.png     -> mapa do Ato 3

import type { Act } from "../types";

/** Ícone do botão "Mapa da Área" no Silksong. Para trocar, coloque seu arquivo em
 *  public/imagens/silksong/ e mude o nome abaixo (ex.: "icone-mapa.png"). */
export const SILKSONG_MAP_ICON = `${import.meta.env.BASE_URL}imagens/silksong/icone-mapa.png`;

/**
 * Áreas cujo mapa muda conforme o ato: liste os atos que TÊM imagem própria.
 * A chave é o id da área (o mesmo de silksongAreas.ts).
 * Quando a área tem 2 ou mais atos aqui, o modal do mapa ganha as abas de Ato
 * (com o mesmo aviso de spoiler dos Bosses/NPCs).
 */
export const AREA_MAP_ACTS: Record<string, Act[]> = {
  "docas-profundas": [1, 3],
  "trilha-de-skarr": [1, 3],
  "campos-longinquos": [1, 3],
  "areias-de-karak": [1, 3],
  "grande-portao": [2, 3],
  "saloes-harmonicos": [2, 3],
  "mecanismo-vital": [2, 3],
  "ala-branca": [2, 3],
  "monte-fay": [2, 3],
  "canais-pestilentos": [2, 3],
  "o-berco": [2, 3],
  // exemplo: "medula": [1, 3],   // -> medula-mapa-ato1.png e medula-mapa-ato3.png
};

/**
 * Converte o caminho do mapa base no da versão de um ato:
 *   .../docas-profundas-mapa.png  ->  .../docas-profundas-mapa-ato3.png
 */
export function getActMapSrc(baseSrc: string, act: Act): string {
  return baseSrc.replace(/(\.[A-Za-z0-9]+)$/, `-ato${act}$1`);
}

/* ------------------------------------------------------------------ */
/* Mapas dos ITENS (botão "Itens-mapa" do modal de Itens)              */
/* ------------------------------------------------------------------ */
//
// Cada área tem até 2 versões do mapa de itens:
//   "ato1-2" -> itens dos Atos 1 e 2  (pode ter spoilers do Ato 2)
//   "ato3"   -> itens do Ato 3        (tem spoilers do Ato 3)
//
// Os arquivos ficam em public/imagens/silksong/mapas/itens/ e usam o nome do mapa da área
// sem o "-mapa":
//   vale-dos-ossos-mapa.png  ->  itens/vale-dos-ossos-itens-ato1-2.png
//                                itens/vale-dos-ossos-itens-ato3.png
// (Monte Fay usa o mapa "monte-plumidio-mapa", então vira monte-plumidio-itens-ato3.png.)

export type ItemsMapVersion = "ato1-2" | "ato3";

/** Rótulo de cada versão e o ato cujo conteúdo ela pode revelar. */
export const ITEMS_MAP_VERSIONS: Record<ItemsMapVersion, { label: string; act: Act }> = {
  "ato1-2": { label: "Ato 1 / 2", act: 2 },
  "ato3": { label: "Ato 3", act: 3 },
};

/** Texto do aviso de spoiler da versão (vazio quando não revela nada novo). */
export function itemsMapWarning(version: ItemsMapVersion, baseAct: Act): string {
  const { act } = ITEMS_MAP_VERSIONS[version];
  if (act <= baseAct) return "";
  return version === "ato3"
    ? "Contém spoilers do Ato 3."
    : "Pode conter spoilers da parte do Ato 2.";
}

/**
 * Áreas que JÁ TÊM mapa de itens: liste as versões que existem.
 * Enquanto a área não estiver aqui, o botão "Itens-mapa" fica desativado.
 * A chave é o id da área (o mesmo de silksongAreas.ts).
 */
export const AREA_ITEMS_MAPS: Record<string, ItemsMapVersion[]> = {
  // Lista inicial com TODAS as áreas que têm mapa: remova a versão (ou a linha) que não existir.
  "gruta-musgosa":          ["ato1-2", "ato3"], // gruta-musgosa-itens-ato1-2.png / -ato3.png
  "vale-dos-ossos":         ["ato1-2", "ato3"], // vale-dos-ossos-itens-ato1-2.png / -ato3.png
  "medula":                 ["ato1-2", "ato3"], // medula-itens-ato1-2.png / -ato3.png
  "trilha-de-skarr":        ["ato1-2", "ato3"], // trilha-de-skarr-itens-ato1-2.png / -ato3.png
  "docas-profundas":        ["ato1-2", "ato3"], // docas-profundas-itens-ato1-2.png / -ato3.png
  "campos-longinquos":      ["ato1-2", "ato3"], // campos-longinquos-itens-ato1-2.png / -ato3.png
  "pantano-cinzento":       ["ato1-2", "ato3"], // pantano-cinzento-itens-ato1-2.png / -ato3.png
  "campanula":              ["ato1-2", "ato3"], // campanula-itens-ato1-2.png / -ato3.png
  "cascomadeira":           ["ato1-2", "ato3"], // cascomadeira-itens-ato1-2.png / -ato3.png
  "degraus-devastados":     ["ato1-2", "ato3"], // degraus-devastados-itens-ato1-2.png / -ato3.png
  "covil-dos-vermes":       ["ato1-2", "ato3"], // covil-dos-vermes-itens-ato1-2.png / -ato3.png
  "caminho-dos-pecadores":  ["ato1-2", "ato3"], // caminho-dos-pecadores-itens-ato1-2.png / -ato3.png
  "bilebrejo":              ["ato1-2", "ato3"], // bilebrejo-itens-ato1-2.png / -ato3.png
  "areias-de-karak":        ["ato1-2", "ato3"], // areias-de-karak-itens-ato1-2.png / -ato3.png
  "grande-portao":          ["ato1-2", "ato3"], // grande-portao-itens-ato1-2.png / -ato3.png
  "saloes-harmonicos":      ["ato1-2", "ato3"], // saloes-harmonicos-itens-ato1-2.png / -ato3.png
  "claustroforjas":         ["ato1-2", "ato3"], // claustroforjas-itens-ato1-2.png / -ato3.png
  "camaras-sussurrantes":   ["ato1-2", "ato3"], // camaras-sussurrantes-itens-ato1-2.png / -ato3.png
  "ala-branca":             ["ato1-2", "ato3"], // ala-branca-itens-ato1-2.png / -ato3.png
  "saloes-supremos":        ["ato1-2", "ato3"], // saloes-supremos-itens-ato1-2.png / -ato3.png
  "memorium":               ["ato1-2", "ato3"], // memorium-itens-ato1-2.png / -ato3.png
  "mecanismo-vital":        ["ato1-2", "ato3"], // mecanismo-vital-itens-ato1-2.png / -ato3.png
  "o-rochedo":              ["ato1-2", "ato3"], // o-rochedo-itens-ato1-2.png / -ato3.png
  "monte-fay":              ["ato1-2", "ato3"], // monte-plumidio-itens-ato1-2.png / -ato3.png
  "canais-pestilentos":     ["ato1-2", "ato3"], // canais-pestilentos-itens-ato1-2.png / -ato3.png
  "bosque-dos-lumes":       ["ato1-2", "ato3"], // bosque-dos-lumes-itens-ato1-2.png / -ato3.png
  "o-berco":                ["ato1-2", "ato3"], // o-berco-itens-ato1-2.png / -ato3.png
  "o-abismo":               ["ato1-2", "ato3"], // o-abismo-itens-ato1-2.png / -ato3.png
  "verdania":               ["ato1-2", "ato3"], // verdania-itens-ato1-2.png / -ato3.png
  "necrosseo":              ["ato1-2", "ato3"], // necrosseo-itens-ato1-2.png / -ato3.png
  "ninho-de-tecela-atla":   ["ato1-2", "ato3"], // ninho-de-tecela-atla-itens-ato1-2.png / -ato3.png
  "ninho-de-tecela-cindril":["ato1-2", "ato3"], // ninho-de-tecela-cindril-itens-ato1-2.png / -ato3.png
  "ninho-de-tecela-karn":   ["ato1-2", "ato3"], // ninho-de-tecela-karn-itens-ato1-2.png / -ato3.png
  "ninho-de-tecela-murglin":["ato1-2", "ato3"], // ninho-de-tecela-murglin-itens-ato1-2.png / -ato3.png
  "ninho-de-tecela-absolom":["ato1-2", "ato3"], // ninho-de-tecela-absolom-itens-ato1-2.png / -ato3.png
  "capela-da-bruxa":        ["ato1-2", "ato3"], // capela-da-bruxa-itens-ato1-2.png / -ato3.png
  "cantoclave":             ["ato1-2", "ato3"], // cantoclave-itens-ato1-2.png / -ato3.png
  "orgao-exaustor":         ["ato1-2", "ato3"], // orgao-exaustor-itens-ato1-2.png / -ato3.png
  "voltninho":              ["ato1-2", "ato3"], // veio-brilhoso-itens-ato1-2.png / -ato3.png
  "torre-de-corais":        ["ato1-2", "ato3"], // torre-de-corais-itens-ato1-2.png / -ato3.png
  "aldeia-distante":        ["ato1-2", "ato3"], // aldeia-distante-itens-ato1-2.png / -ato3.png
};

/**
 * Converte o caminho do mapa da área no do mapa de itens de uma versão:
 *   .../mapas/vale-dos-ossos-mapa.png  ->  .../mapas/itens/vale-dos-ossos-itens-ato3.png
 */
export function getItemsMapSrc(areaMapSrc: string, version: ItemsMapVersion): string {
  return areaMapSrc.replace(
    /\/([^/]+?)(?:-mapa)?(\.[A-Za-z0-9]+)$/,
    (_m, name: string, ext: string) => `/itens/${name}-itens-${version}${ext}`,
  );
}
