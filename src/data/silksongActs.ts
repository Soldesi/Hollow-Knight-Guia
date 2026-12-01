// src/data/silksongActs.ts
// Define em qual ATO (1, 2 ou 3) cada boss / NPC / item aparece, para as abas dos modais.
//
// Como funciona (prioridade):
//   1) campo `act` dentro do próprio boss/NPC/item em silksongAreas.ts (ex.: act: 3)
//   2) exceção em ENTRY_ACT, com a chave "id-da-area|Nome exato"
//   3) ato padrão da área em AREA_ACT
//   4) Ato 1, se a área não estiver listada
//
// Regra para evitar spoiler: na dúvida, coloque a entrada no ato MAIS TARDIO.
//
// Fontes da pesquisa: Hollow Knight Wiki (página dos Atos), Silksong Wiki (lista de bosses
// por ato) e game-checklists.com (Wishes por ato). Definição dos atos:
//   Ato 1 = de Fiarlongo até a entrada da Cidadela (Última Juíza ou Fantasma)
//   Ato 2 = a partir da entrada na Cidadela, até a Grande Mãe Seda
//   Ato 3 = só depois do final do Ato 2 (Abismo, Corações Antigos, Wishes do Ato 3)
import type { Act } from "../types";

export type { Act };

export const ACTS: { id: Act; label: string }[] = [
  { id: 1, label: "Ato 1" },
  { id: 2, label: "Ato 2" },
  { id: 3, label: "Ato 3" },
];

/** Ato padrão de cada área (id = o mesmo id usado em silksongAreas.ts). */
export const AREA_ACT: Record<string, Act> = {
  // ----- Ato 1: de Fiarlongo até a entrada da Cidadela -----
  "gruta-musgosa": 1,
  "vale-dos-ossos": 1,
  medula: 1,
  "ninho-de-tecela-atla": 1,
  "trilha-de-skarr": 1,
  "docas-profundas": 1,
  "campos-longinquos": 1,
  "pantano-cinzento": 1,
  campanula: 1,
  cascomadeira: 1,
  "covil-dos-vermes": 1,
  "caminho-dos-pecadores": 1,
  "a-bruma": 1,
  bilebrejo: 1, // o Fantasma (Phantom) é uma entrada alternativa para a Cidadela, ainda no Ato 1
  "degraus-devastados": 1,
  "areias-de-karak": 1,
  "grande-portao": 1,

  // ----- Ato 2: Cidadela e áreas ligadas a ela -----
  "camaras-corais": 2, // Salões Harmônicos
  "obras-inferiores": 2, // Claustroforjas
  "camaras-sussurrantes": 2,
  "ala-branca": 2,
  "saloes-harmonicos": 2, // Salões Supremos
  memorium: 2,
  "mecanismo-vital": 2,
  "o-rochedo": 2,
  "monte-fay": 2,
  "canais-pestilentos": 2,
  "bosque-dos-lumes": 2, // exige o Manto de Plumídio (pulo duplo), obtido no Ato 2
  "o-berco": 2,

  // ----- Ato 3: Abismo e final do jogo -----
  "o-abismo": 3,
  verdania: 3,
  "memoria-vermelha": 3,
};

/** Exceções: entradas que aparecem em um ato diferente do padrão da área. */
export const ENTRY_ACT: Record<string, Act> = {
  // ===== Ato 2 =====
  "docas-profundas|Arqui-irmãos Signis e Gron": 2,
  "campos-longinquos|Besta-alada Selvagem": 2, // 2ª luta, via Wish (a 1ª é no Ato 1)
  "pantano-cinzento|Shakra": 2, // duelo só no Ato 2, após a Wish Trail's End
  "caminho-dos-pecadores|Chef Desacreditada Lugoli": 2,
  "areias-de-karak|Mosquicórnio Furioso": 2,
  "bilebrejo|Groal, o Magnífico": 2,
  "bilebrejo|Caçadora": 2, // a Caçadora só é encontrada nos Canais Pestilentos (Ato 2)

  // ===== Ato 3 =====
  "gruta-musgosa|Xamãs Caracóis": 3,
  "campos-longinquos|Skarrcantora Carmelita": 3,
  "campos-longinquos|Mestre da Corrida Veloz": 3,
  "campos-longinquos|Gurr, o Proscrito": 3,
  "pantano-cinzento|Pai Corbo": 3,
  "degraus-devastados|Garmond Perdido": 3,
  "areias-de-karak|Rei Coral Khann": 3,
  "areias-de-karak|Voltverme": 3,
  "areias-de-karak|Vigilante da Borda": 3,
  "cascomadeira|Nyleth": 3,
  "cascomadeira|Guardião do Santuário Seth": 3,
  // Na wiki, Nyleth e Seth ficam no Grande Portão (Ato 3). Se você mover os dois
  // para a área "grande-portao" no silksongAreas.ts, estas duas linhas já cobrem:
  "grande-portao|Nyleth": 3,
  "grande-portao|Guardião do Santuário Seth": 3,
  "covil-dos-vermes|Zango Plasmificado": 3,
  "camaras-corais|Devoradora de Sinos": 3,
  "camaras-sussurrantes|Trobbio Atormentado": 3,
  "monte-fay|Alfinistra": 3,
  "monte-fay|Senhor Cogumelo": 3,
};

type ActEntry = { name?: string; title?: string; act?: Act };

export function getEntryAct(areaId: string, entry: ActEntry): Act {
  if (entry.act) return entry.act;
  const label = entry.name ?? entry.title ?? "";
  return ENTRY_ACT[`${areaId}|${label}`] ?? AREA_ACT[areaId] ?? 1;
}