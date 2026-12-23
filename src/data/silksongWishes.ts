// src/data/silksongWishes.ts
// Desejos (missões secundárias) do Silksong por área.
//
// Regras deste arquivo:
//  - Cada desejo fica na área onde é ACEITO: no quadro de Desejos da área ou com o NPC que pede.
//    Quando o desejo aparece em mais de um lugar, vale o primeiro da lista da fonte.
//  - `act` é o ato em que o desejo pode ser aceito (as abas do modal usam esse valor).
//  - `spoiler` (opcional) esconde o card atrás de um aviso, como nos bosses.
//
// Categorias (nomes do jogo em PT-BR): Missão Principal (objetivos da história), Auxílio, Coleta, Caçada, Grande Caçada, Doação, Entrega.
// Há ainda três desejos únicos: Aprendizado (Diário do Caçador), Testemunha e Aço (modo Alma de Aço).
//
// Imagens: public/imagens/silksong/desejos/<categoria>.png (um ícone por categoria, reaproveitado
// por todos os desejos dela). Para um desejo com ícone próprio, use o campo `image` com wishImage().
// Enquanto o arquivo não existir, o modal mostra um placeholder.
//
// Item do desejo (opcional): imagem do item que é preciso pegar, mostrada à DIREITA do texto.
// Coloque o arquivo em public/imagens/silksong/desejos/itens/<nome>.png e use:
//   itemImage: wishItemImage("musgogaba"), itemName: "Musgogaba",
// Para desejos com vários componentes, use `items` (lista de { name, image }): o card
// mostra uma miniatura de cada item. As imagens desses itens ficam em
// public/imagens/silksong/Itens/<nome>.png (as mesmas usadas no modal de Itens da área).
//
// Fonte: game-checklists.com (lista dos desejos, atos e recompensas), cruzada com o inventário
// em PT-BR e guias de requisitos para conferir os itens pedidos.
import type { Wish, WishCategory, WishItem } from "../types";
import { itemImage } from "./silksongItems";

export const wishImage = (fileName: string) =>
  `${import.meta.env.BASE_URL}imagens/silksong/desejos/${fileName}.png`;

/** Imagem do item pedido por um desejo (aparece à direita do texto). */
export const wishItemImage = (fileName: string) =>
  `${import.meta.env.BASE_URL}imagens/silksong/desejos/itens/${fileName}.png`;

/** Ordem e rótulo das categorias no modal. */
export const WISH_CATEGORIES: { id: WishCategory; label: string }[] = [
  { id: "principal", label: "Missão Principal" },
  { id: "auxilio", label: "Auxílio" },
  { id: "coleta", label: "Coleta" },
  { id: "cacada", label: "Caçada" },
  { id: "grande-cacada", label: "Grande Caçada" },
  { id: "doacao", label: "Doação" },
  { id: "entrega", label: "Entrega" },
  { id: "aprendizado", label: "Aprendizado" },
  { id: "testemunha", label: "Testemunha" },
  { id: "ritual", label: "Ritual" },
  { id: "aco", label: "Aço" },
];

const QUADRO_VALE = "Quadro de Desejos do Vale dos Ossos";
const QUADRO_CAMPANULA = "Quadro de Desejos de Campânula";
const QUADRO_CANTOCLAVE = "Quadro de Desejos de Cantoclave";
const QUADRO_BAIA = "Quadro de Desejos da Baía de Fiarlongo";
const MENSAGEIROS = "Mensageiros Tipp e Pill, em Campânula";
const ENTREGA_INFO =
  "Pegue a carga com os mensageiros e leve até o destino sem deixá-la quebrar: cada golpe sofrido danifica a carga.";

/** Iguarias do «Grande Sabor de Fiarlongo» (cada uma aparece nos Itens da área em que é obtida). */
const IGUARIAS_GRANDE_SABOR: WishItem[] = [
  { name: "Ensopado de Musgogaba", image: itemImage("ensopado-de-musgogaba") },
  { name: "Néctar Ancestral", image: itemImage("nectar-ancestral") },
  { name: "Naco de Entregador", image: itemImage("naco-de-entregador") },
  { name: "Crostanha", image: itemImage("crostanha") },
  { name: "Larva-do-Lodo em Conserva", image: itemImage("larva-do-lodo-em-conserva") },
];

/** Órgãos do «Banquete da Prole»: caem de inimigos orgânicos de qualquer área. */
const ORGAOS_DA_PROLE: WishItem[] = [
  { name: "Órgão Salteado (15)", image: itemImage("orgao-salteado") },
  { name: "Órgão Retalhado (35)", image: itemImage("orgao-retalhado") },
  { name: "Órgão Espetado (10)", image: itemImage("orgao-espetado") },
];

/** Melodias da Cidadela que formam a Melodia Tríplice. */
const MELODIAS_DA_CIDADELA: WishItem[] = [
  { name: "Melodia do Arquiteto", image: itemImage("melodia-do-arquiteto") },
  { name: "Melodia do Sentinela das Câmaras", image: itemImage("melodia-do-sentinela-das-camaras") },
  { name: "Melodia do Condutor", image: itemImage("melodia-do-condutor") },
];

/** Componentes do «Seda e Alma» (cada um aparece nos Itens da área em que é obtido). */
const COMPONENTES_SEDA_E_ALMA: WishItem[] = [
  { name: "Alma da Dama", image: itemImage("alma-da-dama") },
  { name: "Alma do Eremita", image: itemImage("alma-do-eremita") },
  { name: "Alma de Colecionador", image: itemImage("alma-de-colecionador") },
  { name: "Aranhol", image: itemImage("armador-de-armadilhas") },
];

/** Imagem usada por um desejo: a própria (se houver) ou o ícone da categoria. */
export const getWishImage = (wish: Wish): string => wish.image ?? wishImage(wish.category);

export const SILKSONG_WISHES: Record<string, Wish[]> = {
  /* ------------------------------ ATO 1 ------------------------------ */
  "vale-dos-ossos": [
    {
      id: "coleta-de-frutinhas",
      title: "Coleta de Frutinhas",
      category: "coleta",
      act: 1,
      giver: "Musgo Druida",
      description: "Colete 3 Musgogabas nas áreas cobertas de musgo e entregue-as ao Musgo Druida.",
      reward: "Olho do Druida",
      itemImage: wishItemImage("musgogaba"),
      itemName: "Musgogaba",
    },
    {
      id: "reparos-do-vale-dos-ossos",
      title: "Reparos do Vale dos Ossos",
      category: "doacao",
      act: 1,
      giver: `${QUADRO_VALE} (Flick, o Reparador)`,
      description: "Doe 200 Fragmentos de Casca para reparar o povoado.",
    },
    {
      id: "uma-ponte-salvadora",
      title: "Uma Ponte Salvadora",
      category: "doacao",
      act: 1,
      giver: `${QUADRO_VALE} (Flick, o Reparador)`,
      description: "Doe 300 Fragmentos de Casca para construir uma ponte.",
    },
    {
      id: "vestes-dos-peregrinos",
      title: "Vestes dos Peregrinos",
      category: "cacada",
      act: 1,
      giver: QUADRO_VALE,
      description: "Cace peregrinos assombrados e recolha os Xales Velhos que eles deixam cair.",
      reward: "Colar de Rosários",
      itemImage: wishItemImage("xale-velho"),
      itemName: "Xale Velho",
    },
    {
      id: "escaraligneos-volateis",
      title: "Escaralígneos Voláteis",
      category: "cacada",
      act: 1,
      giver: QUADRO_VALE,
      description: "Encontre e derrote os Escaralígneos na Medula e recolha as Gemas Ígneas.",
      reward: "Medalhão Memorial",
      itemImage: wishItemImage("gema-ignea"),
      itemName: "Gema Ígnea",
    },
    {
      id: "as-pulgas-perdidas",
      title: "As Pulgas Perdidas",
      category: "auxilio",
      act: 1,
      giver: `${QUADRO_VALE} (Mestre das Pulgas Mooshka)`,
      description: "Encontre as pulgas espalhadas por Fiarlongo e leve-as até a Caravana das Pulgas.",
      reward: "Cerveja de Pulga",
    },
    {
      id: "o-terrivel-tirano",
      title: "O Terrível Tirano",
      category: "grande-cacada",
      act: 1,
      giver: `${QUADRO_VALE} (moradores do povoado)`,
      spoiler: "Só leia depois de derrotar o primeiro chefe da Medula.",
      description: "Derrote o Tiranocrânio e recolha o Fragmento de Coroa que ele deixa para concluir o desejo.",
      reward: "Colar de Rosários Pesado",
      itemImage: wishItemImage("fragmento-de-coroa"),
      itemName: "Fragmento de Coroa",
    },
    {
      id: "um-icone-de-esperanca",
      title: "Um Ícone de Esperança",
      category: "doacao",
      act: 2,
      giver: `${QUADRO_VALE} (Flick, o Reparador)`,
      description: "Doe 440 Fragmentos de Casca para erguer um monumento no povoado.",
      reward: "Estatueta de Hornet",
    },
  ],

  "campos-longinquos": [
    {
      id: "espinhos-flexiveis",
      title: "Espinhos Flexíveis",
      category: "cacada",
      act: 1,
      giver: "Costureira",
      description: "Cace os Hokers dos Campos Longínquos e recolha as Fibras Medulares.",
      reward: "Manto do Errante",
      itemImage: wishItemImage("fibra-medular"),
      itemName: "Fibra Medular",
    },
  ],

  "pantano-cinzento": [
    {
      id: "insetos-de-fiarlongo",
      title: "Insetos de Fiarlongo",
      category: "aprendizado",
      act: 1,
      giver: "Nuu",
      description: "Derrote as criaturas de Fiarlongo e preencha todas as entradas do Diário do Caçador.",
      reward: "Melhoria da Bolsa de Ferramentas e a conquista «Caçador Afiado»",
    },
    {
      id: "operacao-infestacao",
      title: "Operação Infestação",
      category: "auxilio",
      act: 2,
      giver: "Yarnaby",
      description: "Consiga Espinhos de Aço com Crull e Benjin, no Caminho dos Pecadores, e leve-os a Yarnaby.",
      reward: "Brasão da Bruxa",
      itemImage: wishItemImage("espinhas-de-aco"),
      itemName: "Espinhas de Aço",
    },
  ],

  cascomadeira: [
    {
      id: "rito-do-polipo",
      title: "Rito do Pólipo",
      category: "coleta",
      act: 1,
      giver: "Grisradix",
      description: "Colete 6 Corações de Pólipo nas flores roxas de Cascomadeira e leve-os a Grisradix.",
      reward: "Bolsa de Pólipo",
      itemImage: wishItemImage("coracao-de-polipo"),
      itemName: "Coração de Pólipo",
    },
    {
      id: "rito-do-renascimento",
      title: "Rito do Renascimento",
      category: "auxilio",
      act: 2,
      giver: "Grisradix",
      description: "Prenda o Broto Retorcido.",
      itemImage: wishItemImage("broto-retorcido"),
      itemName: "Broto Retorcido",
    },
  ],

  campanula: [
    {
      id: "oleo-do-mestre-dos-pinos",
      title: "Óleo do Mestre dos Pinos",
      category: "auxilio",
      act: 1,
      giver: "Mestre Alfineteiro Plinney",
      description: "Traga Óleo Pálido da Cidadela para o Mestre Alfineteiro.",
      reward: "Melhoria da Agulha",
      itemImage: wishItemImage("oleo-palido"),
      itemName: "Óleo Pálido",
    },
    {
      id: "restauracao-de-campanula",
      title: "Restauração de Campânula",
      category: "doacao",
      act: 1,
      giver: `${QUADRO_CAMPANULA} (Pavo)`,
      description: "Doe 250 Rosários para restaurar a cidade.",
    },
    {
      id: "sinos-de-prata",
      title: "Sinos de Prata",
      category: "coleta",
      act: 1,
      giver: QUADRO_CAMPANULA,
      description: "Colete Sinos de Prata nos túneis de veios de sino acima e abaixo de Campânula.",
      reward: "Colar de Rosários",
      itemImage: wishItemImage("sino-prateado"),
      itemName: "Sino Prateado",
    },
    {
      id: "meu-mensageiro-desaparecido",
      title: "Meu Mensageiro Desaparecido",
      category: "auxilio",
      act: 1,
      giver: `${QUADRO_CAMPANULA} (Frey)`,
      description: "Procure o mensageiro Tipp, visto pela última vez na parte de baixo de Cascomadeira.",
      reward: "Frey amplia a loja",
    },
    {
      id: "limpeza-de-corbiscos",
      title: "Limpeza de Corbiscos",
      category: "cacada",
      act: 1,
      giver: `${QUADRO_CAMPANULA} (Creige)`,
      description: "Cace os Corbiscos do Pântano Cinzento e recolha os Andrajos que eles deixam.",
      reward: "Melhoria do Conjunto de Fabricação",
      itemImage: wishItemImage("andrajo"),
      itemName: "Andrajo",
    },
    {
      id: "gloria-de-campanula",
      title: "Glória de Campânula",
      category: "doacao",
      act: 2,
      giver: `${QUADRO_CAMPANULA} (Pavo)`,
      description: "Doe 400 Rosários para a cidade.",
      reward: "Chave do Campalar",
    },
    {
      id: "meu-irmao-desaparecido",
      title: "Meu Irmão Desaparecido",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CAMPANULA} (Tipp)`,
      description: "Procure o mensageiro Pill e descubra onde ele está.",
      reward: "Libera os desejos de Entrega",
    },
    {
      id: "besta-alada-selvagem",
      title: "Besta-alada Selvagem",
      category: "grande-cacada",
      act: 2,
      giver: QUADRO_CAMPANULA,
      description:
        "Siga as cascas trocadas e as marcas de garra até a Besta-alada Selvagem, nos Campos Longínquos. Derrote-a e recolha o Fragmento de Chifre.",
      reward: "Fragmento de Máscara",
      itemImage: wishItemImage("fragmento-de-chifre"),
      itemName: "Fragmento de Chifre",
    },
    {
      id: "fim-da-trilha",
      title: "Fim da Trilha",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CAMPANULA} (Shakra)`,
      description: "Procure Shakra e sua mestra no Bilebrejo. É preciso ter comprado todos os mapas antes.",
      reward: "Anel de Arremesso",
    },
    {
      id: "coracoes-sombrios",
      title: "Corações Sombrios",
      category: "cacada",
      act: 3,
      giver: QUADRO_CAMPANULA,
      description: "Destrua as 12 Massas do Vazio espalhadas por Fiarlongo.",
      reward: "Fragmento de Máscara",
    },
    {
      id: "resolucao-fatal",
      title: "Resolução Fatal",
      category: "auxilio",
      act: 3,
      giver: `${QUADRO_CAMPANULA} (Alfinistra)`,
      description: "Encontre a Alfinistra no lado tempestuoso do Monte Plumídio e derrote-a.",
      reward: "Emblema de Pino e a conquista «Resolução Fatal»",
    },
    {
      id: "extase-do-fim",
      title: "Êxtase do Fim",
      category: "auxilio",
      act: 3,
      giver: `${QUADRO_CAMPANULA} (Mestre das Pulgas Mooshka)`,
      description: "Bata o recorde em todos os jogos do Festival das Pulgas e torne-se a Grande Campeã.",
      reward: "Óleo Pálido",
    },
    {
      id: "chamado-do-heroi",
      title: "Chamado do Herói",
      category: "auxilio",
      act: 3,
      giver: QUADRO_CAMPANULA,
      description: "Procure o inseto aflito perto da Estação Via Campanária dos Degraus Devastados.",
      reward: "Memento Heroico",
    },
    {
      id: "o-cacador-oculto",
      title: "O Caçador Oculto",
      category: "grande-cacada",
      act: 3,
      giver: `${QUADRO_CAMPANULA} (Gilly)`,
      description:
        "Encontre quem roubou a lembrança de Gilly, perto do Santuário do Sino entre as Docas Profundas e os Campos Longínquos, e recupere o Camarada da Relva.",
      reward: "Fragmento de Máscara",
      itemImage: wishItemImage("camarada-da-relva"),
      itemName: "Camarada da Relva",
    },
    {
      id: "suprimentos-do-vale-dos-ossos",
      title: "Suprimentos do Vale dos Ossos",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue suprimentos a Flick, no Vale dos Ossos. ${ENTREGA_INFO}`,
      reward: "150 Rosários",
      itemImage: wishItemImage("carga-dos-mensageiros"),
      itemName: "Suprimentos dos Mensageiros",
    },
    {
      id: "suprimentos-do-descanso-do-peregrino",
      title: "Suprimentos do Descanso do Peregrino",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue suprimentos a Mort, no Descanso do Peregrino. ${ENTREGA_INFO}`,
      reward: "180 Rosários",
      itemImage: wishItemImage("carga-dos-mensageiros"),
      itemName: "Suprimentos dos Mensageiros",
    },
    {
      id: "ovo-da-rainha",
      title: "Ovo da Rainha",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue um frágil Ovo da Rainha a Styx, no Caminho dos Pecadores. ${ENTREGA_INFO}`,
      reward: "260 Rosários (290 no Ato 3)",
      itemImage: wishItemImage("ovo-da-rainha"),
      itemName: "Ovo da Rainha",
    },
    {
      id: "suprimentos-de-cantoclave",
      title: "Suprimentos de Cantoclave",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue suprimentos à Zeladora, em Cantoclave. ${ENTREGA_INFO}`,
      reward: "360 Rosários (410 no Ato 3)",
      itemImage: wishItemImage("carga-dos-mensageiros"),
      itemName: "Suprimentos dos Mensageiros",
    },
    {
      id: "suprimentos-de-pulgatopia",
      title: "Suprimentos de Pulgatopia",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue suprimentos ao Mestre das Pulgas Mooshka, em Pulgatopia. ${ENTREGA_INFO}`,
      reward: "410 Rosários (480 no Ato 3)",
      itemImage: wishItemImage("carga-dos-mensageiros"),
      itemName: "Suprimentos dos Mensageiros",
    },
    {
      id: "laca-liquida",
      title: "Laca Líquida",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue Laca Líquida ao Fabricante de Máscaras, no Monte Plumídio. ${ENTREGA_INFO}`,
      reward: "560 Rosários (650 no Ato 3)",
      itemImage: wishItemImage("laca-liquida"),
      itemName: "Laca Líquida",
    },
    {
      id: "suprimentos-da-baia-de-fiarlongo",
      title: "Suprimentos da Baía de Fiarlongo",
      category: "entrega",
      act: 2,
      giver: MENSAGEIROS,
      description: `Entregue suprimentos a Brack, na Baía de Fiarlongo. Só aparece depois de descobrir a Baía. ${ENTREGA_INFO}`,
      reward: "410 Rosários (480 no Ato 3)",
      itemImage: wishItemImage("carga-dos-mensageiros"),
      itemName: "Suprimentos dos Mensageiros",
    },
    {
      id: "o-mar-esquecido",
      title: "O Mar Esquecido",
      category: "auxilio",
      act: 3,
      giver: `${QUADRO_CAMPANULA} (Tipp e Pill)`,
      description: [
        "Só aparece no Ato 3, para quem já tem o Impulso de Seda e ainda não entrou na Baía de Fiarlongo.",
        "Procure a entrada escondida nas cavernas a leste de Pulgatopia e abra a passagem até a Baía de Fiarlongo. Depois, saia da Baía pelo túnel que leva ao Bilebrejo e quebre a parede que dá no acampamento de Shakra. Volte a Campânula e fale de novo com Tipp e Pill.",
      ],
      reward: "Sem recompensa direta (libera a entrega «Suprimentos da Baía de Fiarlongo»)",
    },
    {
      id: "suprimentos-do-acampamento",
      title: "Suprimentos do Acampamento dos Sobreviventes",
      category: "entrega",
      act: 3,
      giver: MENSAGEIROS,
      description: `Entregue suprimentos a Flick, no Acampamento dos Sobreviventes. ${ENTREGA_INFO}`,
      reward: "180 Rosários",
      itemImage: wishItemImage("carga-dos-mensageiros"),
      itemName: "Suprimentos dos Mensageiros",
    },
  ],

  "covil-dos-vermes": [
    {
      id: "assistente-do-alquimista",
      title: "Assistente do Alquimista",
      category: "coleta",
      act: 1,
      giver: "Alquimista Zylotol",
      description:
        "Colete Plásmio dos brotos na parte de baixo do Covil dos Vermes, usando um golpe com o Frasco da Agulha totalmente carregado.",
      reward: "Frasco de Plásmio",
      itemImage: wishItemImage("plasmio"),
      itemName: "Plásmio",
    },
    {
      id: "alquimia-avancada",
      title: "Alquimia Avançada",
      category: "coleta",
      act: 3,
      giver: "Alquimista Zylotol",
      description: "Colete Sangue Plasmificado das criaturas infectadas do Covil dos Vermes.",
      reward: "Glândula de Plásmio",
      itemImage: wishItemImage("sangue-plasmificado"),
      itemName: "Sangue Plasmificado",
    },
  ],

  "caminho-dos-pecadores": [
    {
      id: "visceras-de-barata",
      title: "Vísceras de Barata",
      category: "cacada",
      act: 1,
      giver: "Crull e Benjin",
      description: "Cace as baratas de lama do Caminho dos Pecadores e recolha as vísceras delas.",
      reward: "Tachinhas",
      itemImage: wishItemImage("visceras-de-barata"),
      itemName: "Vísceras de Barata",
    },
  ],

  "degraus-devastados": [
    {
      id: "uma-vassala-perdida",
      title: "Aço: Uma Vassala Perdida",
      category: "aco",
      act: 3,
      giver: "Vidente de Aço Zi",
      description:
        "Só no modo Alma de Aço. Investigue os locais de descanso marcados pela Vidente de Aço para encontrar a vassala dela.",
      reward: "Pedra de Crescimento",
    },
  ],

  /* ------------------------------ ATO 2 ------------------------------ */
  "saloes-harmonicos": [
    {
      id: "grande-sabor-de-fiarlongo",
      title: "Grande Sabor de Fiarlongo",
      category: "coleta",
      act: 2,
      giver: "Mergwin, o Leal",
      description:
        "Reúna as cinco iguarias (Ensopado de Musgogaba, Néctar Ancestral, Naco de Entregador, Crostanha e Larva-do-Lodo em Conserva) e leve-as a Mergwin.",
      reward: "Óleo Pálido",
      items: IGUARIAS_GRANDE_SABOR,
    },
  ],

  "mecanismo-vital": [
    {
      id: "melodia-triplice",
      title: "Melodia Tríplice",
      category: "principal",
      act: 2,
      giver: "Estátuas Mecânicas, no Mecanismo Vital",
      description:
        "Aprenda as três melodias guardadas pelas Estátuas Mecânicas (do Arquiteto, do Sentinela das Câmaras e do Condutor) e toque a Melodia Tríplice no elevador do Mecanismo Vital.",
      reward: "Acesso ao Berço",
      noIcon: true,
      items: MELODIAS_DA_CIDADELA,
    },
  ],

  cantoclave: [
    {
      id: "construindo-cantoclave",
      title: "Construindo Cantoclave",
      category: "doacao",
      act: 2,
      giver: QUADRO_CANTOCLAVE,
      description: "Doe 300 Rosários para o refúgio.",
      reward: "Libera «Fortalecendo Cantoclave»",
    },
    {
      id: "fortalecendo-cantoclave",
      title: "Fortalecendo Cantoclave",
      category: "doacao",
      act: 2,
      giver: QUADRO_CANTOCLAVE,
      description: "Doe 500 Rosários para fortalecer o refúgio.",
    },
    {
      id: "mercador-errante",
      title: "Mercador Errante",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CANTOCLAVE} (Jubilana)`,
      description: "Procure Jubilana, vista pela última vez na parte de baixo das Câmaras Corais.",
      reward: "Jubilana abre uma loja em Cantoclave",
    },
    {
      id: "a-mercadora-perdida",
      title: "A Mercadora Perdida",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CANTOCLAVE} (Jubilana)`,
      description: "Procure Jubilana, vista pela última vez perto do Memorium.",
      reward: "Jubilana amplia a loja",
    },
    {
      id: "alfinetes-finos",
      title: "Alfinetes Finos",
      category: "cacada",
      act: 2,
      giver: QUADRO_CANTOCLAVE,
      description: "Cace os coristas armados com alfinetes na Cidadela e recolha os Alfinetes Finos.",
      reward: "Colar de Rosários Pesado",
      itemImage: wishItemImage("pino-fino"),
      itemName: "Pino Fino",
    },
    {
      id: "mantos-do-coro",
      title: "Mantos do Coro",
      category: "cacada",
      act: 2,
      giver: QUADRO_CANTOCLAVE,
      description: "Cace os coristas encapuzados na Cidadela e recolha os Mantos do Coro.",
      reward: "Colar de Rosários Pesado",
      itemImage: wishItemImage("manto-de-cantico"),
      itemName: "Manto de Cântico",
    },
    {
      id: "audiencia-final",
      title: "Audiência Final",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CANTOCLAVE} (Segundo Sentinela)`,
      description: "Siga as marcas deixadas perto de Cantoclave para encontrar o Segundo Sentinela.",
      reward: "Vínculo Reserva",
    },
    {
      id: "a-mae-lamentosa",
      title: "A Mãe Lamentosa",
      category: "grande-cacada",
      act: 2,
      giver: QUADRO_CANTOCLAVE,
      description: "Siga o rastro de gosma até a criatura que lamenta n'O Rochedo, derrote-a e recolha o Olho da Progenitora.",
      reward: "Colar de Rosários Pesado",
      itemImage: wishItemImage("olho-da-progenitora"),
      itemName: "Olho da Progenitora",
    },
    {
      id: "alivio-para-os-feridos",
      title: "Alívio para os Feridos",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CANTOCLAVE} (Sherma)`,
      description: "Procure o peregrino Sherma e descubra onde ele está.",
      reward: "Fragmento de Carretel",
    },
    {
      id: "dor-angustia-e-miseria",
      title: "Dor, Angústia e Miséria",
      category: "auxilio",
      act: 3,
      giver: `${QUADRO_CANTOCLAVE} (Trobbio Atormentado)`,
      description: "Volte ao palco da Cidadela, ao lado das Câmaras Sussurrantes.",
      reward: "Espelho Sombrio",
    },
    {
      id: "seda-e-alma",
      title: "Seda e Alma",
      category: "auxilio",
      act: 2,
      giver: `${QUADRO_CANTOCLAVE} (Guardião)`,
      description:
        "Reúna a Alma da Dama, a Alma do Eremita, a Alma de Colecionador e o Aranhol e entregue-os ao Guardião para montar uma armadilha poderosa. Só aparece no fim do Ato 2, depois de cumprir vários outros requisitos.",
      reward: "Armadilha montada pelo Guardião",
      items: COMPONENTES_SEDA_E_ALMA,
    },
  ],

  "canais-pestilentos": [
    {
      id: "banquete-da-prole",
      title: "Banquete da Prole",
      category: "cacada",
      act: 2,
      giver: "Caçadora",
      description:
        "Use ferramentas para conseguir 15 Órgãos Salteados, 35 Retalhados e 10 Espetados para a Caçadora: o golpe final precisa vir da ferramenta certa, e só inimigos orgânicos (como os peregrinos) deixam órgãos. Se ela só for encontrada no Ato 3, este desejo é trocado por «Banquete do Pequeno».",
      reward: "Garralonga",
      items: ORGAOS_DA_PROLE,
    },
    {
      id: "passagem-da-era",
      title: "Testemunha: Passagem da Era",
      category: "testemunha",
      act: 3,
      giver: "Senhor Cogumelo",
      description: "Encontre o Senhor Cogumelo várias vezes, em diferentes lugares de Fiarlongo.",
      reward: "Passagem da Era",
    },
  ],

  /* ------------------------------ ATO 3 ------------------------------ */
  "borda-dos-campos": [
    {
      id: "mais-rapido-de-fiarlongo",
      title: "Corrida: Mais Rápido de Fiarlongo",
      category: "auxilio",
      act: 3,
      giver: "Mestre da Corrida Veloz",
      image: wishImage("mais-rapido-de-fiarlongo"),
      description:
        "Fale com o Mestre da Corrida Veloz e vença-o em três corridas seguidas, cada uma com mais obstáculos e espinhos que a anterior. Depois de concluir o desejo, ele ainda oferece uma quarta corrida, que concede o Memento do Mestre da Corrida.",
      reward: "Colar de Rosários (1ª corrida), Fragmento de Fera (2ª) e Fragmento de Máscara (3ª)",
    },
  ],

  /* ------------------- MAR DA MÁGOA (Baía de Fiarlongo e ilhas) ------------------- */
  "baia-de-fiarlongo": [
    {
      id: "forca-do-mar",
      title: "Força do Mar",
      category: "principal",
      act: 2,
      giver: "Objetivo da história (não aparece no quadro)",
      description: [
        "Recupere o Brasão roubado pelos Saqueadores e descubra a base do Capitão Sangrezul, o Forte dos Saqueadores.",
        "Para achar o forte, resolva as pistas dos quatro sinos do Recife Baixocorte: dois toques acima da Ilha Landward; três badaladas ao lado da Concha Mais Alta; um toque dentro do Ninho Spikecrust; e o último toque na borda onde o sal encontra a costa. Depois, recupere o item roubado dentro do forte.",
      ],
      reward: "Brasão da Marinheira",
    },
    {
      id: "coleta-de-ovos",
      title: "Coleta de Ovos",
      category: "coleta",
      act: 2,
      giver: QUADRO_BAIA,
      description: "Recolha 6 Ovos de Gaivoso nos penhascos acima da Baía de Fiarlongo e entregue-os no quadro.",
      reward: "Colar de Rosários Pesado (220 Rosários)",
      itemImage: wishItemImage("ovo-de-gaivoso"),
      itemName: "Ovo de Gaivoso",
    },
    {
      id: "recuperar-iscas-artificiais-de-infimos",
      title: "Recuperar Iscas Artificiais de Ínfimos",
      category: "coleta",
      act: 2,
      giver: QUADRO_BAIA,
      description:
        "Encontre as 4 Iscas Artificiais de Ínfimo — uma na Baía de Fiarlongo, uma nas Ilhas Gêmeas, uma na Enseada Mariscada e uma no Recife Baixocorte — e entregue-as no quadro.",
      reward: "Mochila de Sal (ferramenta azul: +20% de dano nos golpes carregados da Agulha)",
      itemImage: wishItemImage("isca-artificial-de-infimo"),
      itemName: "Isca Artificial de Ínfimo",
    },
    {
      id: "misericordia-para-os-saqueados",
      title: "Misericórdia para os Saqueados",
      category: "doacao",
      act: 2,
      giver: QUADRO_BAIA,
      description: "Doe 360 Rosários para ajudar os moradores atacados pelos Saqueadores.",
    },
  ],

  "a-concha-salgada": [
    {
      id: "insetos-a-deriva",
      title: "Insetos à Deriva",
      category: "auxilio",
      act: 2,
      giver: "Lheiro, no alto da Concha Salgada",
      description:
        "Disponível depois de avistar Gamorga. Viaje com a Barqueira até a Jangada dos Linheiros, derrote o grupo de inimigos que assombra a jangada e recolha o Globo do Relâmpago nos destroços.",
      reward: "Globo do Relâmpago (entregue à Barqueira para viajar até Gamorga)",
      itemImage: wishItemImage("globo-do-relampago"),
      itemName: "Globo do Relâmpago",
    },
    {
      id: "abersham-o-insaciavel",
      title: "Abersham, o Insaciável",
      category: "grande-cacada",
      act: 2,
      giver: `Tuosa, na Concha Salgada (também no ${QUADRO_BAIA})`,
      description:
        "Enfrente Abersham na Concha Salgada até ele recuar. Depois, encontre-o de novo no alto dos Pilares, derrote-o e leve a Pluma de Gaivoso de volta à taverna.",
      reward: "Colar de Rosários Pálido (340 Rosários)",
      itemImage: wishItemImage("pluma-de-gaivoso"),
      itemName: "Pluma de Gaivoso",
    },
  ],

  "forte-dos-saqueadores": [
    {
      id: "mar-da-magoa",
      title: "Mar da Mágoa",
      category: "auxilio",
      act: 2,
      giver: `Maego, no alto do Forte dos Saqueadores (também no ${QUADRO_BAIA})`,
      spoiler: "Desejo final da expansão: revela o fim da história do Mar da Mágoa.",
      description: [
        "Disponível depois de derrotar o Capitão Sangrezul na Baía de Fiarlongo.",
        "Fale com Maego para descobrir onde está a Rumopedra, perdida nas Profundezas Submersas. Siga as pistas até o navio abandonado, derrote Garrasco — reanimado pelas Laolas — e leve a Rumopedra de volta a Maego.",
        "Depois dos acontecimentos no Forte, siga para a Rocha Incubadora: enfrente a tripulação dos Sangrezul, destrua o Dauntilus e derrote o Capitão Sangrezul pela última vez, no topo da ilha.",
      ],
      reward: "Brasão da Marinheira evoluído",
    },
  ],

  "mansao-rompessal": [
    {
      id: "ritual-do-linheiro",
      title: "Ritual do Linheiro",
      category: "ritual",
      act: 2,
      giver: "Raspão Servissal",
      description:
        "Receba de Raspão Servissal o Linhador, junto com a Isca e Rede do Linhador, capture 12 espécies diferentes de Insetos de Linha nas águas de Fiarlongo e volte à Mansão Rompessal. Depois de concluir, dá para continuar pescando e ganhar recompensas extras.",
      reward: "Medalhão Memorial",
    },
  ],
};
