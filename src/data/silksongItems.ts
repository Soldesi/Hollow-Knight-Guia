// src/data/silksongItems.ts
// Itens do Silksong por área: ferramentas, melhorias, chaves, pinos e marcadores de mapa,
// Fragmentos de Máscara/Carretel, pulgas, Óleos Pálidos, relíquias, Medalhões Memoriais,
// Mementos, Corações, itens do Campalar e Metais Artesanais.
//
// Regras deste arquivo:
//  - Descrição curta: só como conseguir (e, nas ferramentas, uma frase com o efeito).
//  - Sem nomes em inglês e sem citar personagens/lugares de outras áreas (evita spoiler).
//  - Cada item tem `act` explícito (1, 2 ou 3): o ato em que ele pode ser obtido. Itens de
//    áreas do Ato 1 que exigem habilidades de atos posteriores (Garra de Seda, Manto de
//    Plumídio, Impulso de Seda) ficam no ato dessas habilidades.
//
// Imagens: public/imagens/silksong/Itens/<arquivo>.png. Enquanto o arquivo não existir,
// o modal mostra um placeholder. Itens repetidos (pulgas, fragmentos etc.) usam a mesma imagem.
//
// Fontes: Hollow Knight Wiki (itens, chaves, pinos, Mementos, corações e melhorias do Campalar),
// Wanderer's Journal (nomes e localizações cruzados com os arquivos do jogo), além de guias
// especializados para máscaras, carretéis, pulgas, relíquias, ferramentas e Óleo Pálido.
// Alguns nomes de móveis e marcadores foram mantidos em tradução descritiva quando não havia
// um rótulo PT-BR oficial verificável nas referências consultadas.
import type { Act, Item } from "../types";

export const itemImage = (fileName: string) =>
  `${import.meta.env.BASE_URL}imagens/silksong/Itens/${fileName}.png`;

export type SilksongItem = Item & { image: string; act: Act };

/* ---------- construtores ---------- */
const mascara = (id: string, act: Act, how: string): SilksongItem => ({
  id: `mascara-${id}`,
  title: "Fragmento de Máscara",
  image: itemImage("fragmento-de-mascara"),
  act,
  description: how,
});

const carretel = (id: string, act: Act, how: string): SilksongItem => ({
  id: `carretel-${id}`,
  title: "Fragmento de Carretel",
  image: itemImage("fragmento-de-carretel"),
  act,
  description: how,
});

/** Pulga no mesmo padrão das larvas do primeiro jogo: "Pulga — Área (n)". */
const pulga = (areaId: string, areaName: string, n: number, act: Act, how: string): SilksongItem => ({
  id: `pulga-${areaId}-${n}`,
  title: `Pulga — ${areaName} (${n})`,
  image: itemImage("pulga"),
  act,
  description: how,
});

const oleo = (n: number, act: Act, how: string): SilksongItem => ({
  id: `oleo-palido-${n}`,
  title: "Óleo Pálido",
  image: itemImage("oleo-palido"),
  act,
  description: how,
});

const medalhao = (n: number, act: Act, how: string): SilksongItem => ({
  id: `medalhao-${n}`,
  title: "Medalhão Memorial",
  image: itemImage("medalhao-de-memoria"),
  act,
  description: how,
});

const metal = (n: number, act: Act, how: string): SilksongItem => ({
  id: `metal-de-forja-${n}`,
  title: "Metal Artesanal",
  image: itemImage("metal-de-forja"),
  act,
  description: how,
});

type RelicKind = "mandamento" | "pergaminho" | "efigie" | "harpa" | "cilindro";
const RELIC: Record<RelicKind, { title: string; image: string }> = {
  mandamento: { title: "Decreto Harmônico", image: "mandamento-coral" },
  pergaminho: { title: "Pergaminho de Osso", image: "pergaminho-de-osso" },
  efigie: { title: "Efígie de Tecelã", image: "efigie-de-tecela" },
  harpa: { title: "Harpa Rúnica", image: "harpa-runica" },
  cilindro: { title: "Cilindro dos Salmos", image: "cilindro-de-salmo" },
};
const reliquia = (kind: RelicKind, n: number, act: Act, how: string): SilksongItem => ({
  id: `${kind}-${n}`,
  title: RELIC[kind].title,
  image: itemImage(RELIC[kind].image),
  act,
  description: how,
});

/** Ferramenta (ou item único): efeito em uma frase + como conseguir. */
const ferramenta = (
  id: string,
  title: string,
  act: Act,
  what: string,
  how: string,
): SilksongItem => ({
  id,
  title,
  image: itemImage(id),
  act,
  description: `${what} ${how}`,
});

/** Iguaria pedida no desejo «Grande Sabor de Fiarlongo» (todas são do Ato 2). */
const iguaria = (id: string, title: string, how: string): SilksongItem =>
  ferramenta(id, title, 2, "Iguaria pedida no desejo «Grande Sabor de Fiarlongo».", how);

/* =====================================================================
 * ITENS POR ÁREA (chave = id da área em silksongAreas.ts)
 * ===================================================================== */
export const SILKSONG_ITEMS: Record<string, SilksongItem[]> = {
  /* ------------------------------ ATO 1 ------------------------------ */
  "gruta-musgosa": [],

  "vale-dos-ossos": [
    mascara("vale-dos-ossos", 1, "Vendido por Pebb, no Vale dos Ossos, por 300 Rosários."),
    carretel(
      "gruta-musgosa",
      1,
      "No grande poço principal, saia do elevador e siga pelo túnel à direita, acima da saída para a Medula. Suba, passe pelas armadilhas e quebre a parede no fim do caminho.",
    ),
    metal(1, 1, "Vendido por Pebb, no Vale dos Ossos, por 60 Rosários."),
    ferramenta(
      "broche-de-magnetita",
      "Broche de Magnetita",
      1,
      "Atrai os Rosários soltos para perto de Hornet.",
      "Vendido por Pebb, no Vale dos Ossos, por 120 Rosários. No Ato 3, Grindle também o vende por 220 Rosários.",
    ),
    ferramenta(
      "bolsa-de-ferramentas-e-conjunto-de-fabricacao",
      "Bolsa de Ferramentas e Conjunto de Fabricação",
      1,
      "Equipamento que amplia a capacidade de carregar ferramentas e melhora o poder das ferramentas fabricadas.",
      "A Bolsa de Ferramentas já acompanha Hornet desde o início. Ao obter o primeiro Conjunto de Fabricação, os dois passam a ocupar um único espaço do inventário. Cada parte pode receber quatro melhorias.",
    ),
    ferramenta(
      "chave-simples",
      "Chave Simples",
      1,
      "Abre portas trancadas comuns.",
      "Vendida por Pebb, no Vale dos Ossos, por 500 Rosários. Caso não seja comprada no Ato 1, pode ser adquirida de Grindle, nos Degraus Devastados, por 600 Rosários no Ato 3.",
    ),
    ferramenta(
      "olho-do-druida",
      "Olho do Druida",
      1,
      "Transforma o dano sofrido em Seda.",
      "Recompensa por concluir o desejo «Coleta de Frutinhas»: entregue 3 Musgogabas ao Musgo Druida.",
    ),
    ferramenta(
      "olhos-do-druida",
      "Olhos do Druida",
      3,
      "Versão melhorada do Olho do Druida: gera mais Seda ao sofrer dano.",
      "No Ato 3, entregue mais 4 Musgogabas ao Musgo Druida para melhorar o Olho do Druida.",
    ),
    reliquia(
      "mandamento",
      1,
      1,
      "Em Musgália, perto do grande fosso. Quebre a parede falsa dois andares acima do elevador.",
    ),
    reliquia(
      "efigie",
      1,
      1,
      "Em um penhasco perto do grande fosso. Parta de Musgália e salte por cima do fosso.",
    ),
    medalhao(1, 1, "Recompensa por concluir o desejo «Escaralígneos Voláteis», no Vale dos Ossos."),
    iguaria(
      "ensopado-de-musgogaba",
      "Ensopado de Musgogaba",
      "Depois de aceitar o desejo, converse com o Musgo Druida, em Musgália, para recebê-lo.",
    ),
  ],

  medula: [
    pulga(
      "medula",
      "A Medula",
      1,
      1,
      "Em uma sala ao norte da Medula. Basta chegar até ela e libertá-la.",
    ),
    ferramenta(
      "alfinete-reto",
      "Pino Reto",
      1,
      "Ferramenta leve de arremesso.",
      "Fica sobre uma mesa acima da cela de Grindle, na extremidade direita da Medula. Liberte Grindle para pegá-lo.",
    ),
    ferramenta(
      "pingente-de-fragmentos",
      "Pingente de Fragmento",
      1,
      "Faz os inimigos soltarem mais Fragmentos de Carapaça.",
      "Em uma pequena sala na longa descida vertical do centro da Medula.",
    ),
    ferramenta(
      "bussola",
      "Bússola",
      1,
      "Mostra a posição de Hornet no mapa.",
      "Vendida por Shakra, na Medula, por 70 Rosários.",
    ),
    ferramenta(
      "coracao-de-seda",
      "Coração de Seda",
      1,
      "Regenera automaticamente uma parte da Seda de Hornet.",
      "Depois de derrotar a Besta dos Sinos, entre na memória de Seda que surge na arena e conclua o desafio de plataformas. É necessário ter a Lança de Seda para cortar as teias.",
    ),
    medalhao(
      2,
      1,
      "Na borda norte da Medula, perto de uma pulga. Saindo da Estação Via Campanária, siga para a direita e depois para cima.",
    ),
    metal(
      2,
      1,
      "No túnel com rochas explosivas, perto da entrada da Trilha de Skarr. Acerte a rocha brilhante no canto inferior esquerdo da segunda sala à direita da Estação Via Campanária e se afaste: a explosão abre uma passagem secreta.",
    ),

    ferramenta(
      "pena",
      "Pena",
      1,
      "Permite atualizar os mapas com as novas áreas descobertas por Hornet.",
      "Vendida por Shakra, na Medula, por 50 Rosários.",
    ),
    ferramenta(
      "pinos-de-banco",
      "Pinos de Banco",
      1,
      "Marca bancos e outros locais de descanso no mapa.",
      "Vendidos por Shakra por 60 Rosários.",
    ),
    ferramenta(
      "pinos-de-via-campanaria",
      "Pinos de Via Campanária",
      1,
      "Marca as estações de Via Campanária no mapa.",
      "Vendidos por Shakra por 60 Rosários, depois de derrotar a Besta dos Sinos.",
    ),
    ferramenta(
      "marcador-de-casca",
      "Marcador de Casca",
      1,
      "Permite marcar manualmente lugares importantes no mapa.",
      "Vendido por Shakra por 40 Rosários.",
    ),
    ferramenta(
      "bolsa-de-ferramentas",
      "Melhoria da Bolsa de Ferramentas (2/4)",
      1,
      "Aumenta a capacidade de carregar ferramentas e Fragmentos de Casca.",
      "Recompensa de Loddie, na Medula, depois de vencer seu primeiro desafio. Se não for obtida nessa ocasião, pode ser recolhida sobre a mesa no antigo local de Loddie durante o Ato 3.",
    ),
  ],

  "trilha-de-skarr": [
    pulga(
      "trilha-de-skarr",
      "Trilha de Skarr",
      1,
      1,
      "No desafio de plataformas logo no início da Trilha de Skarr.",
    ),
    ferramenta(
      "garra-curva",
      "Curvagarra",
      1,
      "Lâmina curva lançada em arco, ótima contra inimigos voadores.",
      "Vendida pelo Skarr Manchado, na Trilha de Skarr, por 140 Rosários. Se ele tiver sido derrotado, fica caída no chão da trilha.",
    ),
    ferramenta(
      "mascara-fraturada",
      "Máscara Fraturada",
      1,
      "Protege de um golpe que causaria dano crítico, mas se quebra. Pode ser consertada em um banco.",
      "Vendida pelo Skarr Manchado, na Trilha de Skarr, por 260 Rosários. Se ele tiver sido derrotado, fica caída no chão.",
    ),
    ferramenta(
      "foice-curva",
      "Curvafoice",
      3,
      "Versão aprimorada da Curvagarra.",
      "No Ato 3, arremesse a Curvagarra de modo que ela acerte os quatro alvos de uma só vez. Entregue-a ao Skarr Manchado, descanse em um banco e volte: a Curvafoice estará no chão.",
    ),
    medalhao(3, 1, "Abaixo da Capela Arruinada, logo acima dos espinhos vermelhos."),
    ferramenta(
      "marcador-de-caca",
      "Marcador de Caça",
      1,
      "Permite marcar manualmente locais de interesse no mapa.",
      "Vendido por Shakra por 60 Rosários depois de encontrá-la na Trilha de Skarr ou derrotar a Viúva.",
    ),
  ],

  "docas-profundas": [
    pulga(
      "docas-profundas",
      "Docas Profundas",
      1,
      1,
      "Ao lado da Estação Via Campanária, nas Docas Profundas.",
    ),
    pulga(
      "docas-profundas",
      "Docas Profundas",
      2,
      1,
      "Em um trecho alcançado com o Passo Veloz.",
    ),
    pulga(
      "docas-profundas",
      "Docas Profundas",
      3,
      2,
      "Escondida depois da arena do sudeste. É preciso ter a Garra de Seda.",
    ),
    mascara(
      "docas-profundas",
      1,
      "Entrando nas Docas Profundas pela Medula, vença a sequência de ondas de inimigos logo no início. Exige Garra Aderente e Passo Veloz.",
    ),
    carretel(
      "docas-profundas-1",
      1,
      "Comece no poço do canto inferior esquerdo e entre na passagem no meio do lado direito. Na parte de cima da sala grande, atravesse as plataformas até a extrema direita e depois volte para a esquerda.",
    ),
    carretel(
      "docas-profundas-2",
      2,
      "Na extrema direita da região, no poço em forma de bota. Abra a porta com uma Chave Simples e use a Garra de Seda.",
    ),
    ferramenta(
      "fragmento-de-ferrao",
      "Fragmento de Ferrão",
      1,
      "Armadilha de lâminas que perfura os inimigos que encostam nela.",
      "Vendido pela Filha da Forja, nas Docas Profundas, por 140 Rosários e 1 Metal Artesanal.",
    ),
    ferramenta(
      "sino-de-magma",
      "Sino de Magma",
      1,
      "Reduz o dano sofrido por fogo e magma.",
      "Vendido pela Filha da Forja, nas Docas Profundas, por 110 Rosários e 1 Metal Artesanal.",
    ),
    ferramenta(
      "pederneira",
      "Placa Ígnea",
      1,
      "Superaquece a agulha, adicionando chamas aos golpes por um tempo.",
      "Encontrada no cenário das Docas Profundas.",
    ),
    ferramenta(
      "disparo-de-seda-filha-da-forja",
      "Tiro de Seda",
      2,
      "Arma das Tecelãs restaurada; dispara cartuchos de casca usando Seda.",
      "Leve a Ferramenta Arruinada à Filha da Forja por 240 Rosários e 1 Metal Artesanal. Só é possível escolher uma das três versões.",
    ),
    medalhao(4, 1, "No poço de fogo perto do Sino de Mergulho. Quebre a parede falsa a oeste do sino."),
    metal(
      3,
      1,
      "Na arena do inimigo voador flamejante. Também dá para chegar cedo pelo sul dos Campos Longínquos, quebrando uma parede perto do Sino Protetor.",
    ),

    ferramenta(
      "conjunto-de-fabricacao",
      "Melhoria do Conjunto de Fabricação (1/4)",
      1,
      "Aumenta o dano causado pelas ferramentas ofensivas.",
      "Vendido pela Filha da Forja, nas Docas Profundas, por 180 Rosários.",
    ),
    ferramenta(
      "chave-do-sino-de-mergulho",
      "Chave do Sino de Mergulho",
      3,
      "Destranca o acesso ao sino de mergulho das Docas Profundas.",
      "Entregue por Ballow no Ato 3, depois de encontrar os Xamãs Caracóis e iniciar o desejo ligado ao Abismo.",
    ),
    ferramenta(
      "pinos-de-vendedor",
      "Pinos de Vendedor",
      1,
      "Marca os comerciantes no mapa.",
      "Vendidos por Shakra por 80 Rosários depois de entrar nas Docas Profundas, no Covil dos Vermes ou no Pântano Cinzento.",
    ),
    ferramenta(
      "marcador-de-anel",
      "Marcador de Anel",
      1,
      "Permite marcar manualmente lugares importantes e inimigos perigosos no mapa.",
      "Vendido por Shakra por 40 Rosários depois de entrar nas Docas Profundas ou no Covil dos Vermes.",
    ),
  ],

  "campos-longinquos": [
    pulga(
      "campos-longinquos",
      "Campos Longínquos",
      1,
      1,
      "Na sala com armadilha a oeste da Estação de Descanso.",
    ),
    pulga(
      "campos-longinquos",
      "Campos Longínquos",
      2,
      1,
      "No atalho entre a Estação Via Campanária e a Estação de Descanso.",
    ),
    mascara(
      "campos-longinquos-1",
      1,
      "Use a corrente de vento à direita da casa da Costureira e suba até o topo, quebrando as rochas pelo caminho. Exige o Manto do Errante.",
    ),
    mascara(
      "campos-longinquos-2",
      2,
      "No canto inferior direito, dentro da caverna do crânio gigante. Ao entrar, começam ondas de inimigos seguidas de plataformas. Exige Garra de Seda, Manto do Errante e Manto de Plumídio.",
    ),
    ferramenta(
      "sino-protetor",
      "Sino Protetor",
      1,
      "Protege Hornet enquanto ela usa Vincular para se curar.",
      "Sobre uma plataforma em uma sala ao sul dos Campos Longínquos.",
    ),
    ferramenta(
      "cinto-pesado",
      "Cinto Pesado",
      1,
      "Reduz o recuo dos golpes e o empurrão ao sofrer dano.",
      "Vendido por Mort, na Estação de Descanso, por 160 Rosários.",
    ),
    reliquia("pergaminho", 1, 1, "Escondido a leste da casa da Costureira."),
    medalhao(5, 1, "Vendido por Mort, na Estação de Descanso, por 150 Rosários."),
    medalhao(20, 3, "Logo atrás da entrada da sequência de memória da Skarrcantora Carmelita."),

    ferramenta(
      "bolsa-de-ferramentas",
      "Melhoria da Bolsa de Ferramentas (1/4)",
      1,
      "Aumenta a capacidade de carregar ferramentas e Fragmentos de Casca.",
      "Vendida por Mort, na Estação de Descanso, por 220 Rosários. Caso não seja comprada antes, Grindle pode vendê-la no Ato 3, nos Degraus Devastados, pelo mesmo preço.",
    ),
    ferramenta(
      "coracao-de-skarr",
      "Coração de Skarr",
      3,
      "Um dos Corações Antigos necessários para o desejo dos Xamãs Caracóis.",
      "Derrote a Skarrcantora Carmelita em sua memória, na área secreta acima dos Campos Longínquos. A entrada exige a Elegia das Profundezas e o Impulso de Seda.",
    ),
  ],

  "pantano-cinzento": [
    pulga(
      "pantano-cinzento",
      "Pântano Cinzento",
      1,
      1,
      "Acima da Casa dos Corbos, no Pântano Cinzento.",
    ),
    pulga(
      "pantano-cinzento",
      "Pântano Cinzento",
      2,
      1,
      "Na sala secreta a nordeste do Quase Lar, onde fica Kratt.",
    ),
    pulga(
      "pantano-cinzento",
      "Pântano Cinzento",
      3,
      1,
      "No topo da torre oeste do Pântano Cinzento.",
    ),
    carretel(
      "pantano-cinzento-1",
      1,
      "No topo do poço maior entre o Caminho dos Pecadores e o Lago dos Corbos. Exige a Garra Aderente.",
    ),
    carretel(
      "pantano-cinzento-2",
      1,
      "Resgate 15 pulgas e fale com a Caravana das Pulgas. Ao acompanhar a mudança dela para o novo acampamento, o fragmento é a recompensa.",
    ),
    ferramenta(
      "infusao-da-pulga",
      "Cerveja de Pulga",
      1,
      "Aumenta temporariamente a velocidade de movimento e de ataque.",
      "Recompensa de Grishkin por concluir o desejo «As Pulgas Perdidas».",
    ),
    ferramenta(
      "pimpilho",
      "Almofapino",
      1,
      "Bolsa de tecido com material volátil que explode ao atingir inimigos ou quando seu pavio é aceso.",
      "Fabricado em uma mesa na sala secreta ao norte do Lar de Yarnaby, à esquerda da torre oeste. Suba pelas paredes a partir do banco do Quase Lar. Custa 1 Metal Artesanal.",
    ),
    ferramenta(
      "alfinete-triplo",
      "Pino Tríplice",
      1,
      "Três alfinetes lançados de uma vez.",
      "Recompensa da sala de combate na extremidade leste do Pântano Cinzento, em uma caverna escondida acima do Lago dos Corbos.",
    ),
    reliquia("pergaminho", 2, 1, "Na seção subterrânea a leste do Quase Lar."),
    medalhao(6, 2, "Em um salto difícil no Quase Lar. Exige o Manto de Plumídio."),
    medalhao(
      7,
      1,
      "Nos esgotos escuros do Pântano Cinzento, cheios de ácaros agressivos. Chegando pela Estação Via Campanária, mantenha-se na parte de cima.",
    ),

    ferramenta(
      "bolsa-de-ferramentas",
      "Melhoria da Bolsa de Ferramentas (3/4)",
      3,
      "Aumenta a capacidade de carregar ferramentas e Fragmentos de Casca.",
      "Recompensa de Nuu, no Quase Lar, depois de completar o desejo relacionado ao Diário do Caçador e preencher todas as entradas do diário.",
    ),
    ferramenta(
      "conjunto-de-fabricacao",
      "Melhoria do Conjunto de Fabricação (2/4)",
      1,
      "Aumenta o dano causado pelas ferramentas ofensivas.",
      "Recompensa de Creige, no Quase Lar, depois de concluir e entregar o desejo «Limpeza de Corbiscos».",
    ),
    ferramenta(
      "memento-de-corbo",
      "Memento de Corbo",
      3,
      "Emblema de ferro da Corte dos Corbos.",
      "Derrote a Corte dos Corbos e o Pai Corbo no Lago dos Corbos, no Ato 3.",
    ),
    ferramenta(
      "campanula-de-corbos",
      "Campânula de Corbos",
      3,
      "Ninho instalado do lado de fora do Campalar; os Corbos deixam nele Rosários e Fragmentos de Casca com o passar do tempo.",
      "Encontrada na sala após a arena da Corte dos Corbos, depois de derrotar o Pai Corbo no Ato 3.",
    ),
    ferramenta(
      "memento-de-nuu",
      "Memento de Nuu",
      3,
      "Símbolo concedido em reconhecimento a um verdadeiro caçador.",
      "Complete todas as entradas do Diário do Caçador e converse com Nuu no Quase Lar.",
    ),
    iguaria(
      "nectar-ancestral",
      "Néctar Ancestral",
      "Compre de Creige, no Quase Lar, por 480 Rosários. Depois, desça ao porão da taverna e vença as ondas de inimigos para pegá-lo.",
    ),
  ],

  campanula: [
    pulga(
      "campanula",
      "Campânula",
      1,
      1,
      "Acima da entrada que vem de Cascomadeira. Exige a Garra Aderente.",
    ),
    carretel(
      "campanula",
      1,
      "Vendido por Frey, em Campânula, por 270 Rosários, após concluir o desejo «Meu Entregador Desaparecido».",
    ),
    ferramenta(
      "multiamarrador",
      "Multivinculador",
      1,
      "Estende a duração do Vincular e aumenta o efeito de cura.",
      "Vendido por Frey, em Campânula, por 880 Rosários, após concluir o desejo «Meu Entregador Desaparecido».",
    ),
    mascara(
      "campanula-besta-alada",
      2,
      "Desejo do quadro de Campânula: derrote a Besta-alada Selvagem nos Campos Longínquos e volte ao quadro.",
    ),
    mascara(
      "campanula-gurr",
      3,
      "Desejo do quadro de Campânula: derrote Gurr, o Proscrito, na área secreta sob os Campos Longínquos e volte ao quadro.",
    ),
    mascara(
      "campanula-vazio",
      3,
      "Desejo do quadro de Campânula: destrua 12 Massas do Vazio espalhadas por Fiarlongo e volte ao quadro.",
    ),
    medalhao(8, 1, "Vendido em Campânula por 330 Rosários."),
    medalhao(19, 3, "Acima do Lar de Hornet, alcançado com o Impulso de Seda."),
    ferramenta(
      "pinos-de-ventrica",
      "Pinos de Ventrica",
      2,
      "Marca as estações de Ventrica no mapa.",
      "Após abrir a primeira Ventrica, peça os pinos a Shakra. Eles ficam disponíveis para compra por 80 Rosários em um encontro posterior.",
    ),
    iguaria(
      "naco-de-entregador",
      "Naco de Entregador",
      "Entrega feita pelos mensageiros Tipp e Pill, liberada depois de concluir os desejos dos irmãos. Tem tempo limitado, não permite usar as Vias Campanárias e estraga se Hornet sofrer dano.",
    ),
    ferramenta(
      "chave-do-campalar",
      "Chave do Campalar",
      2,
      "Destranca a casa de Hornet em Campânula.",
      "Entregue por Pavo depois de concluir o desejo «Glória de Campânula» e pelo menos outros dois desejos da cidade.",
    ),
    ferramenta(
      "escrivaninha-do-campalar",
      "Escrivaninha do Campalar",
      2,
      "Permite consultar as coleções de Relíquias e Cilindros de Salmo dentro de casa.",
      "Comprada de Frey por 380 Rosários depois de liberar o Campalar.",
    ),
    ferramenta(
      "luzes-cintilantes-do-campalar",
      "Luzes Cintilantes do Campalar",
      2,
      "Adicionam iluminação decorativa à casa de Hornet.",
      "Compradas de Frey por 320 Rosários.",
    ),
    ferramenta(
      "laca-do-campalar",
      "Laca do Campalar",
      2,
      "Permite escolher uma cor para a parte externa da casa.",
      "Comprada de Frey por 520 Rosários.",
    ),
    ferramenta(
      "spa-pessoal-do-campalar",
      "Spa Pessoal do Campalar",
      2,
      "Permite recuperar Vida e Seda dentro de casa.",
      "Comprado de Frey por 1.100 Rosários, depois de adquirir dois outros móveis do Campalar.",
    ),
    ferramenta(
      "gramofone-do-campalar",
      "Gramofone do Campalar",
      2,
      "Permite ouvir os Cilindros de Salmo dentro de casa.",
      "Comprado de Frey por 490 Rosários depois de adquirir a Escrivaninha e entregar todos os Cilindros de Salmo a Cardinius.",
    ),
    ferramenta(
      "alma-do-eremita",
      "Alma do Eremita",
      2,
      "Componente do desejo «Seda e Alma».",
      "Entregue pelo Eremita do Sino, que vive escondido abaixo da estação da Via Campanária de Campânula, atrás de uma parede que pode ser quebrada.",
    ),
    ferramenta(
      "convocacao-dos-corbos",
      "Convocação dos Corbos",
      3,
      "Convite necessário para acessar a reunião da Corte dos Corbos no Lago dos Corbos.",
      "No Ato 3, depois de avançar o desejo «Aguardando o Fim», descanse no banco de Campânula: ela aparece no chão, ao lado do banco. Se não aparecer, saia da área e volte. Leve-a até a grande construção junto ao Lago dos Corbos, no Pântano Cinzento, para abrir o caminho até a Corte.",
    ),
  ],

  cascomadeira: [
    pulga(
      "cascomadeira",
      "Cascomadeira",
      1,
      1,
      "Presa em vinhas, perto das flores inimigas.",
    ),
    mascara(
      "cascomadeira",
      1,
      "No ponto mais à direita da região. Atravesse as plataformas sobre as flores e corte as vinhas. Exige Garra Aderente, Manto do Errante e Passo Veloz.",
    ),
    ferramenta(
      "alfinete-longo",
      "Pinolongo",
      1,
      "Alfinete pesado, feito para perfurar cascas duras.",
      "Em uma pequena sala que aparece no mapa de Campânula, mas só é alcançada por Cascomadeira, atrás de um ninho de vespas.",
    ),
    ferramenta(
      "bolsa-de-polipo",
      "Bolsa de Pólipo",
      1,
      "Aplica veneno de ação rápida às ferramentas equipadas.",
      "Recompensa por concluir o desejo «Rito do Pólipo»: leve seis Corações de Pólipo a Grisradix, na pequena sala no centro de Cascomadeira.",
    ),
    reliquia(
      "efigie",
      3,
      2,
      "Em Cascomadeira, logo depois de sair da Capela da Bruxa: siga para o leste a partir da entrada da capela.",
    ),
  ],

  "degraus-devastados": [
    pulga(
      "degraus-devastados",
      "Degraus Devastados",
      1,
      1,
      "No caminho para as Areias de Karak. Exige a Garra Aderente.",
    ),
    mascara(
      "degraus-devastados",
      2,
      "Saindo da junção com o Vale dos Ossos e Cascomadeira, siga para a esquerda e suba pelas plataformas, enfrentando inimigos no caminho. Exige Garra de Seda, Manto de Plumídio e Passo Veloz.",
    ),
    carretel("degraus-devastados", 2, "Vendido por Grindle, nos Degraus Devastados, por 680 Rosários. Exige o Manto de Plumídio."),
    ferramenta(
      "picareta-ladra",
      "Catassaque",
      2,
      "Rouba Rosários e Fragmentos de Carapaça dos inimigos e causa dano extra.",
      "Vendida por Grindle, nos Degraus Devastados, por 740 Rosários. Exige o Manto de Plumídio.",
    ),
    ferramenta(
      "marca-do-ladrao",
      "Marca do Ladrão",
      2,
      "Os inimigos soltam mais Rosários, mas Hornet perde alguns ao sofrer dano.",
      "Vendida por Grindle, nos Degraus Devastados, por 350 Rosários. Exige o Manto de Plumídio.",
    ),
    ferramenta(
      "dados-de-magnetita",
      "Dados de Magnetita",
      1,
      "Dados magnéticos que dizem trazer sorte.",
      "Recompensa de Lumble A Sortuda, nos Degraus Devastados. No Ato 3, Grindle também os vende por 300 Rosários.",
    ),
    reliquia("cilindro", 2, 2, "Vendido por Grindle, nos Degraus Devastados, por 240 Rosários. Exige o Manto de Plumídio."),
    medalhao(
      10,
      1,
      "No Fosso dos Escultores de Areia: entre em um buraco um andar abaixo do caminho que leva à Alfinistra.",
    ),
    metal(4, 1, "Dentro de um fosso, antes da arena da Última Juíza."),

    ferramenta(
      "conjunto-de-fabricacao",
      "Melhoria do Conjunto de Fabricação (4/4)",
      3,
      "Aumenta o dano causado pelas ferramentas ofensivas.",
      "Vendido por Grindle, nos Degraus Devastados, por 700 Rosários. Exige o Manto de Plumídio.",
    ),
    ferramenta(
      "memento-heroico",
      "Memento Heroico",
      3,
      "Relíquia de uma aldeia perdida para a Assombração de Fiarlongo.",
      "Conclua o desejo «Chamado do Herói», derrotando o Garmond Perdido nos Degraus Devastados.",
    ),
  ],

  "covil-dos-vermes": [
    pulga(
      "covil-dos-vermes",
      "Covil dos Vermes",
      1,
      1,
      "Atrás de uma parede falsa na sala alta principal do Covil dos Vermes.",
    ),
    mascara(
      "covil-dos-vermes",
      1,
      "Entrando pela Gruta Musgosa, deslize para dentro da água e quebre a parede à direita, logo abaixo do atalho aberto com a Chave Simples. Exige o Passo Veloz.",
    ),
    ferramenta(
      "frasco-de-plasmium",
      "Frasco de Plásmio",
      1,
      "Concede vida acima do limite normal.",
      "Recompensa por concluir o desejo «Assistente do Alquimista», no Covil dos Vermes.",
    ),
    ferramenta(
      "bolsa-do-inseto-morto",
      "Bolsa do Inseto Morto",
      1,
      "Hornet mantém metade dos Rosários ao ser derrotada. No modo Alma de Aço, é substituída pela Sacola de Casca.",
      "No corpo de um inseto, em uma sala vigiada a nordeste do Covil dos Vermes.",
    ),
    medalhao(
      9,
      1,
      "Escondido no fim dos túneis de Plásmio. Pode ser pego durante o desejo «Assistente do Alquimista».",
    ),
  ],

  "caminho-dos-pecadores": [
    pulga(
      "caminho-dos-pecadores",
      "Caminho dos Pecadores",
      1,
      1,
      "Na sala alta do leste, acima de Styx. Exige a Garra Aderente.",
    ),
    ferramenta(
      "tachinhas",
      "Tachinhas",
      1,
      "Pinos espalhados pelo chão que perfuram os inimigos que pisam neles.",
      "Recompensa por concluir o desejo «Vísceras de Barata», de Crull e Benjin, no Caminho dos Pecadores.",
    ),
    ferramenta(
      "bracelete-farpado",
      "Bracelete Farpado",
      1,
      "Aumenta o dano dos golpes de agulha, mas também o dano sofrido.",
      "Nos túneis do Caminho dos Pecadores.",
    ),

    ferramenta(
      "chave-simples",
      "Chave Simples",
      1,
      "Abre uma fechadura simples e se quebra após o uso.",
      "Derrubada por um Roachkeeper na parte nordeste do Caminho dos Pecadores.",
    ),
    iguaria(
      "larva-do-lodo-em-conserva",
      "Larva-do-Lodo em Conserva",
      "Na cozinha do alto do Caminho dos Pecadores: toque o gongo, vença o desafio de combate e derrote a Chef Desacreditada Lugoli. Exige o Manto de Plumídio.",
    ),
  ],

  bilebrejo: [
    pulga(
      "bilebrejo",
      "Bilebrejo",
      1,
      1,
      "A oeste do Órgão Exaustor, atrás da porta norte.",
    ),
    pulga(
      "bilebrejo",
      "Bilebrejo",
      2,
      1,
      "No caminho para a entrada do Caminho dos Pecadores.",
    ),
    pulga(
      "bilebrejo",
      "Bilebrejo",
      3,
      1,
      "Quebre a parede perto do banco secreto. Exige a Garra Aderente.",
    ),
    mascara(
      "bilebrejo",
      2,
      "Na base do maior poço, entre na passagem à direita no topo, atravesse o poço menor até outro, pegue a saída à direita na metade da subida e siga até o fim da passagem, para cima e para a direita. Exige Garra de Seda, Garra Aderente, Manto do Errante e Manto de Plumídio.",
    ),
    ferramenta(
      "estilingue-rapido",
      "Sela Rápida",
      1,
      "Dobra a quantidade de ferramentas arremessadas.",
      "Acima de um teto quebrável no Bilebrejo.",
    ),
    ferramenta(
      "anel-de-arremesso",
      "Anel de Arremesso",
      2,
      "Anel que ricocheteia entre inimigos e superfícies.",
      "Recompensa por concluir o desejo «Fim da Trilha», entregue por Shakra no Bilebrejo.",
    ),
    medalhao(
      17,
      2,
      "Na sala escura e infestada ao norte do Órgão Exaustor. Saindo do Órgão, vá para a direita, depois para o norte e para a esquerda.",
    ),
    medalhao(18, 2, "Escondido em um cadáver. Quebre a parede ao sul do banco secreto de Groal."),
    ferramenta(
      "alma-de-colecionador",
      "Alma de Colecionador",
      2,
      "Componente do desejo «Seda e Alma».",
      "No corpo encontrado dentro de uma pequena casa-sino abandonada em Bilefúgio, um pouco à esquerda da arena de Groal, o Magnífico. Exige o Manto de Plumídio.",
    ),
  ],

  "areias-de-karak": [
    pulga(
      "areias-de-karak",
      "Areias de Karak",
      1,
      2,
      "No desafio de saltos da sala do centro-sul das Areias de Karak.",
    ),
    medalhao(11, 2, "No desafio de plataformas perto do Vigilante da Borda."),

    ferramenta(
      "chave-simples",
      "Chave Simples",
      2,
      "Abre uma fechadura simples e se quebra após o uso.",
      "Encontrada no cadáver ao lado de um banco, na extremidade leste das Areias de Karak.",
    ),
    ferramenta(
      "memento-cinza",
      "Memento Cinza",
      3,
      "Lembrança gravada em pedra desgastada pela areia e pelo tempo.",
      "Alcance a área escondida no meio-oeste das Areias de Karak, toque o Agulino perto da estátua e derrote o Vigilante da Borda. Exige o Impulso de Seda.",
    ),
    iguaria(
      "crostanha",
      "Crostanha",
      "Logo acima da ligação com os Degraus Devastados, atrás de uma parede quebrável. Exige a Garra de Seda.",
    ),
  ],

  "grande-portao": [
    carretel("grande-portao", 2, "Atravesse as plataformas até o topo do mecanismo móvel do Grande Portão."),
    ferramenta(
      "coracao-de-polen",
      "Coração de Pólen",
      3,
      "Um dos Corações Antigos necessários para o desejo dos Xamãs Caracóis.",
      "Recompensa por derrotar Nyleth em seu santuário escondido. Com o Impulso de Seda, quebre a parede no poço do elevador do Grande Portão e vença o Guardião do Santuário Seth para abrir o caminho até a arena.",
    ),
  ],

  /* ------------------------------ ATO 2 ------------------------------ */
  "saloes-harmonicos": [
    pulga(
      "saloes-harmonicos",
      "Salões Harmônicos",
      1,
      2,
      "No desafio de plataformas ao norte do Spa da Cidadela.",
    ),
    pulga(
      "saloes-harmonicos",
      "Salões Harmônicos",
      2,
      2,
      "Em um poço secreto. Ative o ventilador do poço para alcançá-la.",
    ),
    mascara(
      "saloes-harmonicos",
      2,
      "Comece no Mecanismo Vital, desça e siga para a esquerda até um grupo de inimigos. Depois de derrotá-los, abra a porta à esquerda.",
    ),
    oleo(
      1,
      2,
      "Ao fim de um quebra-cabeça de empurrar caixas indicado pelo Mestre Alfineteiro Plinney. Fica no mapa dos Salões Harmônicos, mas o acesso é pelas Câmaras Sussurrantes.",
    ),
    oleo(
      2,
      2,
      "Recompensa por concluir o desejo «Grande Sabor de Fiarlongo»: leve todos os ingredientes pedidos ao Mergwin O Leal.",
    ),
    medalhao(13, 2, "Na Grande Via Campanária, alcançada passando pelo Órgão Exaustor."),

    ferramenta(
      "peca-de-coracao-mecanico",
      "Peça de Coração Mecânico",
      2,
      "Uma das três peças necessárias para montar o Coração Mecânico.",
      "Resolva o desafio secreto dos sinos nos Salões Harmônicos. Acione a placa no chão e toque a sequência correta de sinos nas três rodadas.",
    ),
    ferramenta(
      "marcador-escuro",
      "Marcador Escuro",
      2,
      "Permite marcar manualmente locais de interesse no mapa.",
      "Vendido por Shakra por 90 Rosários depois de entrar na Cidadela.",
    ),
    ferramenta(
      "marcador-de-bronze",
      "Marcador de Bronze",
      2,
      "Permite marcar manualmente locais de interesse no mapa.",
      "Vendido por Shakra por 120 Rosários depois de entrar na Cidadela.",
    ),
  ],

  cantoclave: [
    mascara(
      "cantoclave",
      2,
      "Vendido por Jubilana, em Cantoclave, por 750 Rosários, após concluir o desejo «A Mercadora Perdida».",
    ),
    carretel(
      "cantoclave",
      2,
      "Vendido por Jubilana, em Cantoclave, por 500 Rosários, após concluir o desejo «A Mercadora Perdida».",
    ),
    metal(7, 2, "Vendido por Jubilana, em Cantoclave, por 180 Rosários, após concluir o desejo «A Mercadora Perdida»."),
    reliquia("mandamento", 2, 2, "Vendido em Cantoclave por 180 Rosários, depois do segundo desejo de Jubilana."),
    ferramenta(
      "extensor-de-carretel",
      "Extensor de Carretel",
      2,
      "Permite armazenar Seda extra.",
      "Vendido por Jubilana, em Cantoclave, por 720 Rosários, após concluir o desejo «A Mercadora Perdida».",
    ),
    ferramenta(
      "garra-do-ascendente",
      "Empunhadura de Subida",
      2,
      "Permite se manter no lugar enquanto sobe por uma parede.",
      "Vendida por Jubilana, em Cantoclave, por 350 Rosários, após concluir o desejo «A Mercadora Perdida».",
    ),
    ferramenta(
      "cordas-de-aranha",
      "Cordões de Aranha",
      2,
      "Expande e fortalece os efeitos do Agulino.",
      "Vendidas por Jubilana, em Cantoclave, por 320 Rosários, após concluir o desejo «A Mercadora Perdida».",
    ),
    ferramenta(
      "chave-branca",
      "Chave Branca",
      2,
      "Abre a passagem para a Ala Branca, na Cidadela.",
      "Encontrada no cadáver de um cirurgião no extremo direito da cidade antes de sua restauração. Depois do desejo «Mercador Errante», pode ser comprada de Jubilana por 220 Rosários.",
    ),
    ferramenta(
      "chave-simples",
      "Chave Simples",
      2,
      "Abre uma fechadura simples e se quebra após o uso.",
      "Vendida por Jubilana por 650 Rosários depois do desejo «Mercador Errante».",
    ),
  ],

  claustroforjas: [
    pulga(
      "claustroforjas",
      "Claustroforjas",
      1,
      2,
      "Ao lado do Caldeirão, do lado esquerdo.",
    ),
    pulga(
      "claustroforjas",
      "Claustroforjas",
      2,
      2,
      "No caminho que vem do Bosque dos Lumes.",
    ),
    carretel(
      "claustroforjas-1",
      2,
      "No poço acima do caminho para o Bosque dos Lumes, entre na passagem mais baixa à direita e vença os inimigos.",
    ),
    carretel(
      "claustroforjas-2",
      2,
      "Entrando pela Ala Branca, mantenha-se à direita e desça até o fundo do grande espaço.",
    ),
    ferramenta(
      "roda-dentada",
      "Roda Mecânica",
      2,
      "Lâmina circular que avança cortando os inimigos.",
      "Vendida pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 360 Rosários e 1 Metal Artesanal.",
    ),
    ferramenta(
      "coroa-serrilhada",
      "Bainha Serrilhada",
      2,
      "Gira lâminas na barra do manto, ferindo os inimigos próximos.",
      "Vendida pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 230 Rosários e 1 Metal Artesanal.",
    ),
    ferramenta(
      "apoio-de-escaravelho",
      "Braçaranha",
      2,
      "Aumenta a flexibilidade e permite recuos rápidos.",
      "Vendido pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 140 Rosários e 1 Metal Artesanal.",
    ),
    ferramenta(
      "disparo-de-seda-arquiteto",
      "Tiro de Seda",
      2,
      "Arma das Tecelãs restaurada; dispara cartuchos de casca usando Seda.",
      "Leve a Ferramenta Arruinada ao Décimo Segundo Arquiteto por 130 Rosários e 1 Metal Artesanal. Só é possível escolher uma das três versões.",
    ),
    ferramenta(
      "broca-do-escavador",
      "Broca do Cavador",
      2,
      "Leva Hornet para baixo enquanto destrói o que estiver no caminho.",
      "Encontrada no cenário das Claustroforjas.",
    ),
    reliquia("cilindro", 1, 2, "Em uma passagem lateral das Claustroforjas, perto da saída para o sul."),
    reliquia("pergaminho", 4, 2, "Atrás de uma parede falsa na primeira sala, do lado oeste."),
    medalhao(12, 2, "Na mesma passagem lateral das Claustroforjas onde fica o Cilindro dos Salmos."),
    metal(6, 2, "No túnel de lava sob o Caldeirão."),

    ferramenta(
      "chave-de-arquiteto",
      "Chave de Arquiteto",
      2,
      "Abre a Capela dos Arquitetos nas Claustroforjas.",
      "Vendida pelo Décimo Segundo Arquiteto por 110 Rosários depois que Hornet reúne 25 ferramentas.",
    ),
    ferramenta(
      "conjunto-de-fabricacao",
      "Melhoria do Conjunto de Fabricação (3/4)",
      2,
      "Aumenta o dano causado pelas ferramentas ofensivas.",
      "Vendido pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 450 Rosários. Exige a Garra de Seda.",
    ),
  ],

  "camaras-sussurrantes": [
    pulga(
      "camaras-sussurrantes",
      "Câmaras Sussurrantes",
      1,
      2,
      "No quebra-cabeça das caixas móveis. Exige a Garra de Seda ou o Manto de Plumídio.",
    ),
    pulga(
      "camaras-sussurrantes",
      "Câmaras Sussurrantes",
      2,
      2,
      "No desafio de plataformas ao lado de Cantoclave.",
    ),
    mascara(
      "camaras-sussurrantes",
      2,
      "No poço alto, ignore a passagem mais baixa à direita e pegue o poço acima dela. Siga para a direita até a sala grande, suba até a saída da esquerda e entre pela passagem secreta no teto. Exige Garra Aderente e Manto do Errante.",
    ),
    ferramenta(
      "espelho-de-garra",
      "Espelho de Garra",
      2,
      "Emite um clarão que fere os inimigos próximos enquanto Hornet usa Vincular.",
      "Recompensa por derrotar Trobbio no palco das Câmaras Sussurrantes.",
    ),
    ferramenta(
      "espelhos-de-garra",
      "Espelhos de Garra",
      3,
      "Versão melhorada, com dois espelhos e uma explosão mais forte.",
      "Derrote Trobbio Atormentado e conclua o desejo «Dor, Angústia e Miséria».",
    ),
    ferramenta(
      "pena-vermelha",
      "Pena Vermelha",
      2,
      "Variante cosmética da Pena: funciona igual e permite atualizar os mapas.",
      "Na mesa da sala de Trobbio, nas Câmaras Sussurrantes, no Ato 2. Só aparece se Hornet ainda não tiver nenhuma Pena, ou seja, se não comprou a Pena de Shakra.",
    ),
    ferramenta(
      "pena-roxa",
      "Pena Roxa",
      3,
      "Variante cosmética da Pena: funciona igual e permite atualizar os mapas.",
      "Na mesma sala de Trobbio, nas Câmaras Sussurrantes, depois de enfrentar Trobbio Atormentado no Ato 3. Só aparece se Hornet chegar ao Ato 3 sem nenhuma Pena (sem comprar a de Shakra e sem pegar a Pena Vermelha).",
    ),
    reliquia("cilindro", 4, 2, "Complete o trecho da superfície atrás de Cantoclave."),
    reliquia("cilindro", 5, 2, "No covil do Sentinela das Câmaras Cardinius."),
    ferramenta(
      "cilindro-sagrado",
      "Cilindro Sagrado",
      2,
      "Relíquia especial, necessária para os 100% do jogo.",
      "Recompensa por concluir o desejo «Melodia do Sentinela das Câmaras».",
    ),
    medalhao(
      14,
      2,
      "Em uma sala escondida perto da saída leste para a superfície. Salte até as Câmaras pela borda leste e entre na sala à esquerda.",
    ),

    ferramenta(
      "peca-de-coracao-mecanico",
      "Peça de Coração Mecânico",
      2,
      "Uma das três peças necessárias para montar o Coração Mecânico.",
      "Resolva o desafio de sinos na pequena sala escura do lado oeste das Câmaras Sussurrantes. Acione a placa no chão e complete as três sequências.",
    ),
  ],

  "ala-branca": [
    carretel(
      "ala-branca-1",
      2,
      "Desça de elevador até o fundo, volte pelas passagens para chamá-lo de novo, espere em uma passagem do meio até ele passar e então desça até o fundo do poço.",
    ),
    carretel(
      "ala-branca-2",
      2,
      "Recompensa por concluir o desejo «Alívio para os Feridos»: fale com Sherma.",
    ),
    ferramenta(
      "faixa-injetora",
      "Conjunto Injetor",
      2,
      "Aumenta a velocidade de Vincular.",
      "No sudeste da Ala Branca.",
    ),
    reliquia("mandamento", 3, 2, "A oeste do poço do elevador. Exige a Chave Branca."),
    reliquia("mandamento", 4, 3, "A leste do poço do elevador, em uma seção alta alcançada com o Impulso de Seda."),

    ferramenta(
      "chave-do-cirurgiao",
      "Chave do Cirurgião",
      2,
      "Abre a comporta localizada abaixo do teatro cirúrgico da Ala Branca.",
      "Encontrada no caminho escondido acima da sala dos agentes funerários, na Ala Branca.",
    ),
    ferramenta(
      "coracao-de-seda",
      "Coração de Seda",
      2,
      "Regenera automaticamente uma parte da Seda de Hornet.",
      "Derrote o chefe oculto da Ala Branca, acessado pela porta aberta com a Chave do Cirurgião, e conclua o breve desafio de plataformas após a luta.",
    ),
  ],

  "saloes-supremos": [
    carretel(
      "saloes-supremos",
      2,
      "Chegue ao topo do poço mais à esquerda dos Salões Supremos. Exige Garra de Seda e Garra Aderente.",
    ),
    ferramenta(
      "mosca-mecanica",
      "Mosca Mecânica",
      2,
      "Companheira mecânica alada que ataca os inimigos próximos.",
      "Fabricada em uma mesa no meio dos Salões Supremos (terceira passagem à esquerda, subindo). Custa 1 Metal Artesanal.",
    ),
    ferramenta(
      "canhao-de-rosarios",
      "Canhão de Rosários",
      2,
      "Atira usando Rosários como munição.",
      "Em uma sala escondida dos Salões Supremos, no Depósito de Rosários. Abra a porta com uma Chave Simples e acerte a alavanca grande algumas vezes.",
    ),
    ferramenta(
      "amarra-de-reserva",
      "Vínculo Reserva",
      2,
      "Armazena Seda para um uso extra de Vincular quando os recursos acabam.",
      "Recompensa por derrotar o Segundo Sentinela.",
    ),
    reliquia("cilindro", 3, 2, "Atrás de uma parede falsa, no trecho que exige a Garra de Seda."),
    reliquia(
      "harpa",
      2,
      3,
      "Só no Ato 3. Fale com o condutor depois de vencer o desafio de combate dos Salões Supremos.",
    ),
  ],

  memorium: [
    {
      ...pulga("memorium", "Memorium", 1, 2, "No norte do Memorium. Precisa ser derrotada para ser libertada."),
      title: "Pulga Gigante — Memorium",
      image: itemImage("pulga-gigante"),
    },
    carretel(
      "memorium",
      2,
      "No poço mais largo do lado esquerdo. Atravesse a área cheia de espinhos e desça até um pouco abaixo da metade.",
    ),
    {
      ...ferramenta(
        "orbevolts",
        "Orbevolts",
        2,
        "Esferas elétricas que podem ser lançadas ou cravadas para liberar energia.",
        "Encontrados no Memorium.",
      ),
      images: [itemImage("orbevolts"), itemImage("orbevolts-2")],
    },
    medalhao(15, 2, "No desafio das flores atiradoras, no terceiro andar do Memorium."),

    ferramenta(
      "peca-de-coracao-mecanico",
      "Peça de Coração Mecânico",
      2,
      "Uma das três peças necessárias para montar o Coração Mecânico.",
      "Resolva o desafio secreto dos sinos no Memorium. Acione a placa no chão e toque corretamente as sequências das três rodadas.",
    ),
    ferramenta(
      "materium",
      "Materium",
      2,
      "Permite consultar e registrar materiais encontrados durante a jornada no Campalar.",
      "Encontrado na parte superior do Memorium, na sala anterior àquela que contém os Voltvessels. Depois, instale-o no Campalar.",
    ),
  ],

  "mecanismo-vital": [
    carretel(
      "mecanismo-vital",
      2,
      "No fundo da região. Vá para a direita, desça mais, vença o inimigo, passe pelo portão e siga para a direita até o fim.",
    ),
    ferramenta(
      "coracao-mecanico",
      "Coração Mecânico",
      2,
      "Ativa o Segundo Sentinela e permite avançar no desejo Audiência Final.",
      "Montado automaticamente ao reunir as três Peças de Coração Mecânico encontradas nos Salões Harmônicos, nas Câmaras Sussurrantes e no Memorium. Entregue-o ao Segundo Sentinela na câmara inferior do Mecanismo Vital.",
    ),
  ],

  "o-rochedo": [
    pulga(
      "o-rochedo",
      "O Rochedo",
      1,
      2,
      "Acima do banco do Rochedo. Exige o Manto de Plumídio.",
    ),
    pulga(
      "o-rochedo",
      "O Rochedo",
      2,
      2,
      "Perto do atalho do Rochedo. Exige a Chave de Apóstata e a Chave de Indolente.",
    ),
    mascara(
      "o-rochedo",
      2,
      "Saindo do banco mais à esquerda, suba e vá para a direita pelo teto quebrável. Abra a fechadura com a Chave de Apóstata. Exige também Garra de Seda, Garra Aderente, Manto do Errante e Manto de Plumídio.",
    ),
    carretel(
      "o-rochedo",
      2,
      "Partindo de baixo, suba pelo lado esquerdo do poço alto e estreito. Exige a Garra Aderente.",
    ),
    reliquia(
      "efigie",
      2,
      2,
      "Na área de areia vermelha. Ignore o caminho da Primeira Pecadora e siga mais para o sul.",
    ),
    medalhao(16, 2, "Dentro do atalho do Rochedo. Exige a Chave de Apóstata."),

    ferramenta(
      "chave-de-indolente",
      "Chave de Indolente",
      2,
      "Abre determinadas celas e passagens do Rochedo.",
      "Encontrada pendurada em uma corrente na sala a oeste do Rochedo.",
    ),
    ferramenta(
      "chave-de-herege",
      "Chave de Herege",
      2,
      "Abre determinadas celas e passagens do Rochedo.",
      "Derrubada pelo último inimigo do desafio de combate no noroeste do Rochedo.",
    ),
  ],

  "monte-fay": [
    pulga(
      "monte-fay",
      "Monte Plumídio",
      1,
      2,
      "No desafio de gelo a oeste do Veio Brilhoso. Exige o Manto de Plumídio.",
    ),
    mascara(
      "monte-plumidio-1",
      2,
      "Saindo do banco mais à esquerda, vá para a esquerda, quebre a parede falsa, entre no pilar oco e suba até o topo. Exige Manto de Plumídio e Garra Aderente.",
    ),
    ferramenta(
      "cristal-de-memoria",
      "Cristal da Memória",
      2,
      "Ao sofrer dano, cria uma memória que se estilhaça em espinhos.",
      "Dentro de um bloco de gelo nos túneis do Monte Plumídio.",
    ),
    ferramenta(
      "disparo-de-seda-monte-plumidio",
      "Tiro de Seda",
      2,
      "Arma das Tecelãs restaurada; dispara cartuchos de casca usando Seda.",
      "Conserte a Ferramenta Arruinada na mesa de uma caverna secreta do Monte Plumídio, usando 1 Metal Artesanal. Só é possível escolher uma das três versões.",
    ),
    ferramenta(
      "distintivo-de-alfinete",
      "Emblema de Pino",
      3,
      "Reduz o tempo de carregamento do Ataque de Foco.",
      "Recompensa ligada à Alfinistra: derrote-a ao norte do Rochedo e conclua o desejo «Resolução Fatal».",
    ),
  ],

  "veio-brilhoso": [
    mascara(
      "veio-brilhoso",
      3,
      "Vá para a direita, quebre a obstrução e entre pelo teto, usando os inimigos como apoio. Exige Manto de Plumídio, Garra de Seda, Garra Aderente e Impulso de Seda.",
    ),
  ],

  "canais-pestilentos": [
    pulga(
      "canais-pestilentos",
      "Canais Pestilentos",
      1,
      2,
      "No caminho secreto ao redor da Estação Via Campanária. Exige a Garra de Seda.",
    ),
    ferramenta(
      "garra-longa",
      "Garralonga",
      2,
      "Aumenta o alcance dos ataques de agulha.",
      "Recompensa por concluir o desejo «Banquete da Prole», da Caçadora, nos Canais Pestilentos.",
    ),
    ferramenta(
      "coroa-de-pureza",
      "Guirlanda de Pureza",
      2,
      "Repele as Larvas-do-Lodo. Se quebrar, pode ser consertada em um banco.",
      "No leste dos Canais Pestilentos.",
    ),

    ferramenta(
      "chave-de-apostata",
      "Chave de Apóstata",
      2,
      "Abre determinadas celas e passagens do Rochedo.",
      "Encontrada junto ao cadáver de uma Mosca-Guardiã, a oeste da casa da Caçadora, nos Canais Pestilentos.",
    ),
  ],

  "bosque-dos-lumes": [
    mascara(
      "bosque-dos-lumes",
      2,
      "No poço alto, suba até a metade e entre na passagem à direita. Desvie dos ataques de fogo até o fim da área, depois suba e vá para a esquerda, até o nicho. Exige Garra de Seda, Garra Aderente, Manto do Errante e Manto de Plumídio.",
    ),
    ferramenta(
      "lanterna-de-fogo-fatuo",
      "Lanterna de Lumefogo",
      2,
      "Gera Lumes que queimam os inimigos, consumindo Seda.",
      "Recompensa por derrotar o Pai da Chama.",
    ),
    reliquia(
      "pergaminho",
      3,
      2,
      "No desafio de plataformas com as lanternas fátuas. Saindo do banco, vá para o leste e depois para o norte.",
    ),
    metal(5, 2, "Em um caminho escondido perto da entrada das Claustroforjas."),
  ],

  /* ------------------------------ ATO 3 ------------------------------ */
  "o-abismo": [
    ferramenta(
      "ovo-arcano",
      "Ovo Arcano",
      3,
      "Relíquia misteriosa ligada ao Vazio.",
      "No caminho dos espinhos brancos. Durante a grande queda, procure a passagem escondida do lado direito.",
    ),
  ],

  /* ------------------------- ÁREAS SECUNDÁRIAS ------------------------- */
  "capela-arruinada": [
    ferramenta(
      "alma-da-dama",
      "Alma da Dama",
      2,
      "Componente do desejo «Seda e Alma».",
      "Entregue pela Dama da Capela, na Capela Arruinada, depois de aceitar o desejo «Seda e Alma».",
    ),
  ],

  "ninho-de-tecela-atla": [
    mascara(
      "ninho-de-tecela-atla",
      1,
      "Entrando pela Gruta Musgosa, enfrente a Viúva, passe pelo portão até o teleporte, volte subindo e indo para a direita e atravesse os obstáculos até a área do alto à esquerda. Exige Garra Aderente, Manto do Errante e Passo Veloz.",
    ),
    carretel(
      "ninho-de-tecela-atla",
      1,
      "No meio do ninho, pegue a passagem do meio, siga até mais ou menos a metade para a esquerda e suba. Exige a Garra Aderente.",
    ),
    ferramenta(
      "luz-tecida",
      "Teceleve",
      1,
      "Acelera a regeneração de Seda.",
      "Dentro da decoração pendurada na sala das Mães-Musgo, no extremo oeste do ninho. Aparece depois de derrotar as duas Mães-Musgo.",
    ),
    reliquia("harpa", 1, 1, "A leste do poço do elevador do ninho."),
    ferramenta(
      "armador-de-armadilhas",
      "Aranhol",
      2,
      "Deixa no chão uma runa de Seda que se inflama quando um inimigo se aproxima.",
      "Pegue o elevador até o andar de baixo do ninho, escale a parede da direita no corredor acima e siga para a esquerda até o teto abobadado com água. Salte até a abertura escondida no teto, suba e vá para a direita: o Aranhol fica no fim do caminho. Exige Garra Aderente e Manto de Plumídio. Componente do desejo «Seda e Alma»: ao entregar o desejo, a ferramenta é removida e não pode ser recuperada.",
    ),
  ],

  "ninho-de-tecela-cindril": [
    ferramenta(
      "tornozeleiras-de-seda-veloz",
      "Tornozeleiras Sedavelozes",
      1,
      "Usam Seda para aumentar a velocidade da corrida.",
      "Na sala do extremo sudeste dos Campos Longínquos. Atravesse a sala correndo para liberá-las. Exige Agulino e Passo Veloz.",
    ),
    reliquia(
      "harpa",
      3,
      1,
      "No desafio de velocidade do Ninho de Tecelã Cindril. Exige Agulino e Cerveja de Pulga.",
    ),
  ],

  "ninho-de-tecela-murglin": [
    ferramenta(
      "ferramenta-arruinada",
      "Ferramenta Arruinada",
      2,
      "Arma quebrada das Tecelãs, que ainda pode ser restaurada.",
      "Atrás da porta aberta com o Agulino, no sudeste do Bilebrejo.",
    ),
  ],

  "borda-dos-campos": [
    mascara(
      "borda-dos-campos",
      3,
      "Recompensa por concluir o desejo «Mais Rápido de Fiarlongo»: vença o Mestre da Corrida Veloz nas três corridas. Ferramentas de velocidade, como as Tornozeleiras Sedavelozes, ficam bloqueadas durante as provas.",
    ),
    ferramenta(
      "memento-do-mestre-da-corrida",
      "Memento do Mestre da Corrida",
      3,
      "Troféu concedido ao inseto mais veloz de Fiarlongo.",
      "Vença as três corridas iniciais do Mestre da Corrida Veloz e, após obter a Flor Eterna e descansar em outro banco, retorne para vencer a quarta corrida, liberada no Ato 3.",
    ),
  ],

  "torre-de-corais": [
    ferramenta(
      "corta-concha",
      "Corta-concha",
      2,
      "Lançada em ângulo, ricocheteia para atingir as presas.",
      "Em um santuário no interior da Torre de Corais, nas Areias de Karak. O caminho até a torre passa pelo Mosquicórnio Furioso.",
    ),

    ferramenta(
      "coracao-encrustado",
      "Coração Encrustado",
      3,
      "Um dos Corações Antigos necessários para o desejo dos Xamãs Caracóis.",
      "Recompensa por derrotar o Rei Coral Khann no topo da Torre de Corais, nas Areias de Karak.",
    ),
  ],

  voltninho: [
    ferramenta(
      "filamento-volt",
      "Filamento Voltaico",
      2,
      "Carrega as Habilidades de Seda com eletricidade.",
      "Recompensa por derrotar o Voltvyrm no Voltninho.",
    ),
  ],

  pulgatopia: [
    oleo(
      3,
      3,
      "Recompensa final da Caravana das Pulgas. No Ato 3, aceite o desejo «Êxtase do Fim» no quadro de Campânula, encontre as pulgas nos Canais Pestilentos e vença os minijogos do Festival das Pulgas, em Pulgatopia.",
    ),
    ferramenta(
      "ovo-de-pulgalia",
      "Ovo de Pulgalia",
      3,
      "Reduz o custo das Habilidades de Seda enquanto a vida está cheia.",
      "Presente do Mestre das Pulgas Mooshka depois de encontrar todas as 30 pulgas perdidas.",
    ),
    metal(8, 2, "Atrás do Lago Pálido, no extremo direito, depois de Pulgatopia. Exige o Manto de Plumídio."),

    ferramenta(
      "bolsa-de-ferramentas",
      "Melhoria da Bolsa de Ferramentas (4/4)",
      3,
      "Aumenta a capacidade de carregar ferramentas e Fragmentos de Casca.",
      "Recompensa do Mestre das Pulgas Mooshka em Pulgatopia, depois de ajudar a Caravana das Pulgas a mudar de acampamento. Exige resgatar 22 pulgas e visitar o Lago Pálido.",
    ),
    ferramenta(
      "memento-do-guardiao",
      "Memento do Guardião",
      3,
      "Medalhão antigo do viajante Seth, concedido em reconhecimento à habilidade.",
      "Depois de acompanhar Seth até Pulgatopia, vença as pontuações dele nos três minijogos do Festival das Pulgas e converse com ele.",
    ),
  ],
  "verdania": [
    ferramenta(
      "coracao-confluido",
      "Coração Confluído",
      3,
      "Coração do Príncipe Verde; pode substituir qualquer um dos outros três Corações Antigos.",
      "Recompensa por derrotar os Dançarinos do Trevo em Verdânia.",
    ),
  ],

  "aldeia-distante": [
    ferramenta(
      "memento-superficial",
      "Memento Superficial",
      3,
      "Lembrança desgastada da Aldeia Distante, muito acima de Fiarlongo.",
      "Durante o desejo «Passagem da Era», alcance a Aldeia Distante na superfície e toque o Agulino na casa em ruínas, na extremidade leste da vila.",
    ),
  ],

  "ninho-de-tecela-absolom": [
    ferramenta(
      "clarivisor",
      "Clarivisor",
      3,
      "Exibe a porcentagem de conclusão e indica itens, habilidades e registros que ainda faltam encontrar.",
      "Encontrado na passagem superior a leste do Ninho de Tecelã Absolom, no Abismo. Depois, instale-o no Campalar para ativar a função.",
    ),
  ],

  "o-berco": [
    ferramenta(
      "coracao-de-seda",
      "Coração de Seda",
      2,
      "Regenera automaticamente uma parte da Seda de Hornet.",
      "Derrote Tessela em seu segundo confronto, no alto do Berço, e conclua a sequência de memória que aparece após a batalha.",
    ),
  ],

  /* ------------------- MAR DA MÁGOA (Baía de Fiarlongo e ilhas) ------------------- */
  // Nomes conforme a localização PT-BR oficial (Hollow Knight Wiki, "Names in Other Languages").
  "baia-de-fiarlongo": [
    ferramenta(
      "trextante",
      "Trextante",
      2,
      "Ferramenta amarela: emite sinais e aponta a direção de objetos valiosos próximos, como depósitos de Rosários, baús, paredes quebráveis e passagens ocultas.",
      "Vendido por Lulena, na Baía de Fiarlongo, por 350 Rosários.",
    ),
    medalhao(21, 2, "Vendido por Lulena, na Baía de Fiarlongo. Compre na primeira visita: ele pode deixar de ficar disponível."),
    ferramenta(
      "chave-simples",
      "Chave Simples",
      2,
      "Abre portas trancadas comuns e quebra depois de um único uso.",
      "Vendida por Lulena, na Baía de Fiarlongo.",
    ),
    ferramenta(
      "isca-artificial-de-infimo",
      "Isca Artificial de Ínfimo",
      2,
      "Pequeno dispositivo feito para atrair e capturar Ínfimos.",
      "Uma das quatro iscas fica na própria Baía de Fiarlongo. Entregue as quatro no quadro de desejos («Recuperar Iscas Artificiais de Ínfimos»).",
    ),
    ferramenta(
      "mochila-de-sal",
      "Mochila de Sal",
      2,
      "Ferramenta azul: aumenta em 20% o dano dos golpes carregados da Agulha e acrescenta dano de sal.",
      "Recompensa do desejo «Recuperar Iscas Artificiais de Ínfimos», ao entregar as quatro iscas no quadro da Baía.",
    ),
    ferramenta(
      "bandeira-dos-saqueadores",
      "Bandeira dos Saqueadores",
      2,
      "Grande bandeira com um símbolo de Hornet, presente dos moradores da Baía. Pode ser instalada do lado de fora do Lar de Hornet.",
      "Entregue por Brack depois de ajudar os moradores da Baía de Fiarlongo.",
    ),
    ferramenta(
      "conchas-brilhantes",
      "Conchas Brilhantes",
      2,
      "Conchas polidas presas por um cordão, usadas como decoração dentro do submarino.",
      "Depois de libertar a Barqueira, jogue o minijogo de quicar pedras e faça pelo menos 50 pontos em uma rodada.",
    ),
  ],

  "ilhas-gemeas": [
    ferramenta(
      "isca-artificial-de-infimo",
      "Isca Artificial de Ínfimo",
      2,
      "Pequeno dispositivo feito para atrair e capturar Ínfimos.",
      "Uma das quatro iscas fica nas Ilhas Gêmeas. Entregue as quatro no quadro de desejos da Baía de Fiarlongo.",
    ),
  ],

  "enseada-mariscada": [
    ferramenta(
      "isca-artificial-de-infimo",
      "Isca Artificial de Ínfimo",
      2,
      "Pequeno dispositivo feito para atrair e capturar Ínfimos.",
      "Uma das quatro iscas fica na Enseada Mariscada. Entregue as quatro no quadro de desejos da Baía de Fiarlongo.",
    ),
  ],

  "recife-baixocorte": [
    ferramenta(
      "isca-artificial-de-infimo",
      "Isca Artificial de Ínfimo",
      2,
      "Pequeno dispositivo feito para atrair e capturar Ínfimos.",
      "Uma das quatro iscas fica no Recife Baixocorte. Entregue as quatro no quadro de desejos da Baía de Fiarlongo.",
    ),
    ferramenta(
      "chave-da-prisao",
      "Chave da Prisão",
      2,
      "Chave de ferro enferrujada que abre a cela do Forte dos Saqueadores, onde a Barqueira está presa.",
      "Depois de derrotar o Capitão Sangrezul na Rocha Incubadora, volte ao Recife Baixocorte e vença a sequência de inimigos junto ao naufrágio.",
    ),
  ],

  "jangada-dos-linheiros": [
    ferramenta(
      "globo-do-relampago",
      "Globo do Relâmpago",
      2,
      "Dispositivo de ferro que atrai e descarrega relâmpagos, deixando o barco atravessar tempestades com segurança.",
      "Vença a sequência de inimigos da Jangada dos Linheiros. Entregue-o à Barqueira para liberar a viagem até Gamorga.",
    ),
  ],

  "gamorga-amaldicoada-pela-tempestade": [
    ferramenta(
      "chave-do-pesquisador",
      "Chave do Pesquisador",
      2,
      "Chave pesada de ferro que abre o alçapão do laboratório inferior de Gamorga.",
      "Encontrada no laboratório superior, no topo de Gamorga.",
    ),
  ],

  "forte-dos-saqueadores": [
    ferramenta(
      "bombasal",
      "Bombasal",
      2,
      "Ferramenta vermelha: bolsa de sal e pó volátil que, arremessada, explode ao atingir inimigos ou superfícies e solta uma nuvem corrosiva de sal.",
      "Encontrada no Forte dos Saqueadores.",
    ),
    medalhao(22, 2, "Sobre uma mesa no Forte dos Saqueadores, perto do cais do submarino."),
    reliquia("pergaminho", 5, 2, "Encontrado no Forte dos Saqueadores. Pode ser vendido ao Catador de Relíquias por 90 Rosários."),
  ],

  "mansao-rompessal": [
    ferramenta(
      "linhador",
      "Linhador",
      2,
      "Ferramenta vermelha: carretilha que usa Seda para lançar a linha e capturar Insetos de Linha em corpos d'água.",
      "Entregue por Raspão Servissal, na Mansão Rompessal, ao iniciar o desejo «Ritual do Linheiro».",
    ),
    {
      id: "isca-e-rede-do-linhador",
      title: "Isca e Rede do Linhador",
      image: itemImage("isca-do-linhador"),
      images: [itemImage("isca-do-linhador"), itemImage("rede-do-linhador")],
      act: 2,
      description:
        "Isca básica para atrair criaturas aquáticas e rede que guarda até 99 Insetos de Linha capturados. Vêm junto com o Linhador, entregues por Raspão Servissal no início do «Ritual do Linheiro».",
    },
    medalhao(23, 2, "Recompensa de Raspão Servissal ao concluir o desejo «Ritual do Linheiro» (12 espécies de Insetos de Linha)."),
    ferramenta(
      "isca-de-lava",
      "Isca de Lava",
      2,
      "Isca reforçada para capturar criaturas que vivem em poças de lava.",
      "Entregue por Raspão Servissal depois de registrar 24 espécies diferentes de Insetos de Linha.",
    ),
    ferramenta(
      "chave-do-quarto",
      "Chave do Quarto",
      2,
      "Chave antiga e trabalhada que abre o quarto principal da Mansão Rompessal.",
      "Entregue por Raspão Servissal depois de registrar 36 espécies diferentes de Insetos de Linha.",
    ),
    ferramenta(
      "isca-de-sangue-vital",
      "Isca de Sangue Vital",
      2,
      "Pingente com uma gema parecida com Sangue Vital cristalizado, que atrai criaturas infundidas com Plasmium.",
      "No quarto principal da Mansão Rompessal, aberto com a Chave do Quarto.",
    ),
    ferramenta(
      "memento-do-linheiro",
      "Memento do Linheiro",
      2,
      "Emblema de ferro com gancho, em homenagem a um grande pescador de Insetos de Linha.",
      "Recompensa de Raspão Servissal ao entregar todas as 60 espécies de Insetos de Linha.",
    ),
  ],

  "profundezas-submersas": [
    ferramenta(
      "rumopedra",
      "Rumopedra",
      2,
      "Antigo dispositivo magnético que aponta para um local específico do Marabaixo.",
      "Deixada por Garrasco ao ser derrotado nas Profundezas Submersas. Leve-a de volta ao Forte dos Saqueadores.",
    ),
    ferramenta(
      "aglomerado-de-perolas",
      "Aglomerado de Pérolas",
      2,
      "Pérolas endurecidas que podem ser quebradas em 480 Rosários.",
      "Em um ponto brilhante, atrás de paredes quebráveis, perto do banco do submarino.",
    ),
    {
      // mesmo nome dos outros cilindros, mas com imagem própria (esta versão vem coberta de algas)
      ...reliquia(
        "cilindro",
        6,
        2,
        "Em um lago na parte de baixo das Profundezas Submersas, perto de um banco. Use o Linhador para pescá-lo.",
      ),
      image: itemImage("cilindro-dos-salmos-com-algas"),
    },
    ferramenta(
      "perola-profunda",
      "Pérola Profunda",
      2,
      "Ferramenta azul: protege a primeira Máscara de Hornet contra um golpe e recarrega depois de 7 acertos em inimigos ou ao descansar em um banco.",
      "Recompensa por derrotar Plasmídia. Use a Isca de Sangue Vital no ponto de pesca escondido na parte inferior esquerda das Profundezas.",
    ),
  ],
};
