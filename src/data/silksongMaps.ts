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
  "grande-portao": [2, 3],
  "saloes-harmonicos": [2, 3],
  "camaras-sussurrantes": [2, 3],
  "ala-branca": [2, 3],
  "saloes-supremos": [2, 3],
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
