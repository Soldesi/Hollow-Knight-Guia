// src/data/silksongActs.ts
// Define em qual ATO (1, 2 ou 3) cada boss / NPC / item aparece, para as abas dos modais.
//
// Como funciona (prioridade):
//   1) campo `act` dentro do próprio boss/NPC/item em silksongAreas.ts (ex.: act: 3)
//   2) exceção em ENTRY_ACT, com a chave "id-da-area|Nome exato"
//   3) ato padrão da área em AREA_ACT
//   4) ato da área principal (`parent`), se a área for secundária e não estiver em AREA_ACT
//   5) Ato 1, se nada for encontrado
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
  // =====================================================================
  // ATO 1 — de Fiarlongo até a entrada da Cidadela
  // =====================================================================
  // Áreas principais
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
  // Áreas secundárias
  "capela-arruinada": 1, // parent: gruta-musgosa
  "ninho-de-tecela-cindril": 1, // parent: campos-longinquos
  "orgao-exaustor": 1, // parent: bilebrejo (Fantasma, rota alternativa do Ato 1)
  necrosseo: 1, // parent: vale-dos-ossos (conteúdo do modo Alma de Aço fica em ENTRY_ACT)

  // =====================================================================
  // ATO 2 — Cidadela e áreas ligadas a ela
  // =====================================================================
  // Áreas principais
  "grande-portao": 2, // primeira área do Ato 2: a porta só abre depois da Última Juíza (Degraus Devastados)
  "areias-de-karak": 2, // a entrada exige a Garra de Seda (Clawline), obtida no Ato 2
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
  verdania: 2, // a parte inicial aparece no Ato 2; a memória completa (Verdânia Perdida) é Ato 3 (ver ENTRY_ACT)
  "o-berco": 2,
  // ids usados em silksongAreas.ts (os nomes acima "camaras-corais"/"obras-inferiores" não batem com eles)
  claustroforjas: 2,
  "saloes-supremos": 2,
  // Áreas secundárias
  cantoclave: 2, // parent: camaras-corais
  pulgatopia: 2, // parent: canais-pestilentos (o Festival das Pulgas é Ato 3, ver ENTRY_ACT)
  "ninho-de-tecela-karn": 2, // parent: covil-dos-vermes (exige a Garra de Seda, obtida no Ato 2)
  "ninho-de-tecela-murglin": 2, // parent: bilebrejo (reparo da Ferramenta Arruinada)
  "capela-da-bruxa": 2, // parent: cascomadeira (desejo Rito do Renascimento, só no Ato 2)
  "torre-de-corais": 2, // parent: areias-de-karak (Corta-concha e Mosquicórnio Furioso; o Rei Coral Khann é Ato 3)
  voltninho: 2, // parent: areias-de-karak (Voltvyrm é chefe opcional do Ato 2)
  // Expansão Sea of Sorrow — a Baía é liberada a partir da metade do Ato 2;
  // as ilhas (parent: baia-de-fiarlongo) herdam esse ato.
  "baia-de-fiarlongo": 2,

  // =====================================================================
  // ATO 3 — Abismo e final do jogo
  // =====================================================================
  // Áreas principais
  "o-abismo": 3,
  "memoria-vermelha": 3,
  // Áreas secundárias
  "ninho-de-tecela-absolom": 3, // parent: o-abismo
  "borda-dos-campos": 3, // parent: campos-longinquos (exige o Impulso de Seda)
  "veio-brilhoso": 3, // parent: monte-fay (exige o Impulso de Seda)
  "aldeia-distante": 3, // parent: o-berco (exige o Impulso de Seda, depois do Berço)
};

/** Exceções: entradas que aparecem em um ato diferente do padrão da área. */
export const ENTRY_ACT: Record<string, Act> = {
  // ===== Ato 2 =====
  "docas-profundas|Arqui-irmãos Signis e Gron": 2,
  "campos-longinquos|Besta-alada Selvagem": 2, // 2ª luta, via Wish (a 1ª é no Ato 1)
  "pantano-cinzento|Shakra": 2, // duelo só no Ato 2, após a Wish Trail's End
  "caminho-dos-pecadores|Chef Desacreditada Lugoli": 2,
  "bilebrejo|Groal, o Magnífico": 2,

  // ===== Ato 3 =====
  // Gruta Musgosa
  "gruta-musgosa|Xamãs Caracóis": 3,
  // Capela Arruinada (a Musgo-Mãe e a Dama da Capela são do Ato 1)
  "capela-arruinada|Xamãs Caracóis": 3,
  "capela-arruinada|Guardião": 3,
  "capela-arruinada|Senhor Cogumelo": 3,
  // Campos Longínquos
  "campos-longinquos|Skarrcantora Carmelita": 3,
  "campos-longinquos|Mestre da Corrida Veloz": 3,
  "campos-longinquos|Gurr, o Proscrito": 3,
  // Campânula
  "campanula|Eremita do Sino": 3, // desejo Alma e Seda
  // Pântano Cinzento
  "pantano-cinzento|Pai Corbo": 3,
  // Degraus Devastados
  "degraus-devastados|Garmond Perdido": 3,
  "degraus-devastados|Vidente de Aço Zi": 3, // modo Alma de Aço
  // Areias de Karak e subáreas
  "areias-de-karak|Vigilante da Borda": 3,
  "torre-de-corais|Rei Coral Khann": 3,
  "voltninho|Nuu": 3, // só aparece depois do Voltvyrm; na dúvida, fica no ato mais tardio
  // Verdânia (memória da Verdânia Perdida)
  "verdania|Cervo-pálido": 3,
  "verdania|Dançarinos do Trevo": 3,
  "verdania|Príncipe Verde": 3,
  // Grande Portão
  "grande-portao|Nyleth": 3,
  "grande-portao|Seth": 3,
  // Covil dos Vermes
  "covil-dos-vermes|Zango Plasmificado": 3,
  // Caminho dos Pecadores (modo Alma de Aço)
  "caminho-dos-pecadores|Skynx": 3,
  // Necrósseo (modo Alma de Aço)
  "necrosseo|Sula": 3,
  "necrosseo|Sombra da Invocação": 3,
  // Salões Harmônicos / Cantoclave
  "camaras-corais|Devoradora de Sinos": 3,
  "camaras-corais|Filhotes da Besta": 3,
  // Câmaras Sussurrantes
  "camaras-sussurrantes|Trobbio Atormentado": 3,
  // Monte Plumídio
  "monte-fay|Alfinistra": 3,
  "monte-fay|Senhor Cogumelo": 3,
  // Canais Pestilentos e Pulgatopia
  "canais-pestilentos|Runt": 3,
  "pulgatopia|Mestre das Pulgas Mooshka": 3, // Festival das Pulgas
  "pulgatopia|Seth": 3,
};

/** Áreas secundárias herdam o ato da área principal quando não estão em AREA_ACT. */
const PARENT_AREA: Record<string, string> = {
  "capela-arruinada": "gruta-musgosa",
  "ninho-de-tecela-cindril": "campos-longinquos",
  "ninho-de-tecela-karn": "covil-dos-vermes",
  "ninho-de-tecela-murglin": "bilebrejo",
  "ninho-de-tecela-absolom": "o-abismo",
  "borda-dos-campos": "campos-longinquos",
  cantoclave: "camaras-corais",
  "torre-de-corais": "areias-de-karak",
  "capela-da-bruxa": "cascomadeira",
  "veio-brilhoso": "monte-fay",
  "aldeia-distante": "o-berco",
  "orgao-exaustor": "bilebrejo",
  voltninho: "areias-de-karak",
  necrosseo: "vale-dos-ossos",
  pulgatopia: "canais-pestilentos",
  // Ilhas da Baía de Fiarlongo
  "ilhas-gemeas": "baia-de-fiarlongo",
  "enseada-mariscada": "baia-de-fiarlongo",
  "a-concha-salgada": "baia-de-fiarlongo",
  "recife-baixocorte": "baia-de-fiarlongo",
  "os-pilares": "baia-de-fiarlongo",
  "gamorga-amaldicoada-pela-tempestade": "baia-de-fiarlongo",
  "jangada-dos-linheiros": "baia-de-fiarlongo",
  "forte-dos-saqueadores": "baia-de-fiarlongo",
  "mansao-rompessal": "baia-de-fiarlongo",
  "profundezas-submersas": "baia-de-fiarlongo",
  dauntilus: "baia-de-fiarlongo",
  "rocha-incubadora": "baia-de-fiarlongo",
};

/** Ato em que a área é acessada (usado para esconder abas anteriores e avisos de spoiler). */
export function getAreaAct(areaId: string): Act {
  const direct = AREA_ACT[areaId];
  if (direct) return direct;
  const parent = PARENT_AREA[areaId];
  return (parent && AREA_ACT[parent]) || 1;
}

type ActEntry = { name?: string; title?: string; act?: Act };

export function getEntryAct(areaId: string, entry: ActEntry): Act {
  if (entry.act) return entry.act;
  const label = entry.name ?? entry.title ?? "";
  return ENTRY_ACT[`${areaId}|${label}`] ?? getAreaAct(areaId);
}