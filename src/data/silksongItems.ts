// src/data/silksongItems.ts
// Itens do Silksong por área: ferramentas, Fragmentos de Máscara, Fragmentos de Carretel,
// pulgas, Óleos Pálidos, relíquias (artefatos), Medalhões de Memória e Metais de Forja.
//
// Regras deste arquivo:
//  - Descrição curta: só como conseguir (e, nas ferramentas, uma frase com o efeito).
//  - Sem nomes em inglês e sem citar personagens/lugares de outras áreas (evita spoiler).
//  - Cada item tem `act` explícito (1, 2 ou 3): o ato em que ele pode ser obtido. Itens de
//    áreas do Ato 1 que exigem habilidades de atos posteriores (Garra de Seda, Manto de
//    Plumídio, Ascensão de Seda) ficam no ato dessas habilidades.
//
// Imagens: public/imagens/silksong/Itens/<arquivo>.png. Enquanto o arquivo não existir,
// o modal mostra um placeholder. Itens repetidos (pulgas, fragmentos etc.) usam a mesma imagem.
//
// Fontes: GamingBolt (máscaras e carretéis), game-checklists.com (pulgas, relíquias,
// medalhões e metais), guides4gamers / PCGamesN / Fragster (ferramentas), PC Gamer /
// GamesRadar (Óleo Pálido) e Critical Hits (nomes em português).
import type { Act, Item } from "../types";

const itemImage = (fileName: string) =>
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
  title: "Medalhão de Memória",
  image: itemImage("medalhao-de-memoria"),
  act,
  description: how,
});

const metal = (n: number, act: Act, how: string): SilksongItem => ({
  id: `metal-de-forja-${n}`,
  title: "Metal de Forja",
  image: itemImage("metal-de-forja"),
  act,
  description: how,
});

type RelicKind = "mandamento" | "pergaminho" | "efigie" | "harpa" | "cilindro";
const RELIC: Record<RelicKind, { title: string; image: string }> = {
  mandamento: { title: "Mandamento Coral", image: "mandamento-coral" },
  pergaminho: { title: "Pergaminho de Osso", image: "pergaminho-de-osso" },
  efigie: { title: "Efígie de Tecelã", image: "efigie-de-tecela" },
  harpa: { title: "Harpa Rúnica", image: "harpa-runica" },
  cilindro: { title: "Cilindro de Salmo", image: "cilindro-de-salmo" },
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

/* =====================================================================
 * ITENS POR ÁREA (chave = id da área em silksongAreas.ts)
 * ===================================================================== */
export const SILKSONG_ITEMS: Record<string, SilksongItem[]> = {
  /* ------------------------------ ATO 1 ------------------------------ */
  "gruta-musgosa": [
    reliquia(
      "mandamento",
      1,
      1,
      "Em Musgália, perto do grande fosso. Quebre a parede falsa dois andares acima do elevador.",
    ),
  ],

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
      "chave-simples",
      "Chave Simples",
      1,
      "Abre portas trancadas comuns.",
      "Vendida por Pebb, no Vale dos Ossos, por 500 Rosários.",
    ),
    ferramenta(
      "olho-do-druida",
      "Olho do Druida",
      1,
      "Transforma o dano sofrido em Seda.",
      "Recompensa do desejo do Musgo Druida: entregue 3 Frutas Musgo a ele. Com mais 4 Frutas Musgo, ele melhora o item.",
    ),
    reliquia(
      "efigie",
      1,
      1,
      "Em um penhasco perto do grande fosso. Parta de Musgália e salte por cima do fosso.",
    ),
    medalhao(1, 1, "Recompensa do desejo dos Besouros-pederneira Voláteis, entregue no Vale dos Ossos."),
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
      "Alfinete Reto",
      1,
      "Ferramenta leve de arremesso.",
      "Fica sobre uma mesa acima da cela de Grindle, na extremidade direita da Medula. Liberte Grindle para pegá-lo.",
    ),
    ferramenta(
      "pingente-de-fragmentos",
      "Pingente de Fragmentos",
      1,
      "Faz os inimigos soltarem mais Fragmentos de Casca.",
      "Em uma pequena sala na longa descida vertical do centro da Medula.",
    ),
    ferramenta(
      "bussola",
      "Bússola",
      1,
      "Mostra a posição de Hornet no mapa.",
      "Vendida por Shakra, na Medula, por 70 Rosários.",
    ),
    medalhao(
      2,
      1,
      "Na borda norte da Medula, perto de uma pulga. Saindo da Via Campanária, siga para a direita e depois para cima.",
    ),
    metal(
      2,
      1,
      "No túnel com rochas explosivas, perto da entrada da Trilha de Skarr. Acerte a rocha brilhante no canto inferior esquerdo da segunda sala à direita da Via Campanária e se afaste: a explosão abre uma passagem secreta.",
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
      "Garra Curva",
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
      "Foice Curva",
      3,
      "Versão aprimorada da Garra Curva.",
      "No Ato 3, arremesse a Garra Curva de modo que ela acerte os quatro alvos de uma só vez. Entregue-a ao Skarr Manchado, descanse em um banco e volte: a Foice Curva estará no chão.",
    ),
    medalhao(3, 1, "Abaixo da Capela da Besta, logo acima dos espinhos vermelhos."),
  ],

  "docas-profundas": [
    pulga(
      "docas-profundas",
      "Docas Profundas",
      1,
      1,
      "Ao lado da estação da Via Campanária das Docas Profundas.",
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
      "Vendido pela Filha da Forja, nas Docas Profundas, por 140 Rosários e 1 Metal de Forja.",
    ),
    ferramenta(
      "sino-de-magma",
      "Sino de Magma",
      1,
      "Reduz o dano sofrido por fogo e magma.",
      "Vendido pela Filha da Forja, nas Docas Profundas, por 110 Rosários e 1 Metal de Forja.",
    ),
    ferramenta(
      "pederneira",
      "Pedra de Pederneira",
      1,
      "Superaquece a agulha, adicionando chamas aos golpes por um tempo.",
      "Encontrada no cenário das Docas Profundas.",
    ),
    ferramenta(
      "disparo-de-seda-filha-da-forja",
      "Disparo de Seda",
      2,
      "Arma das Tecelãs restaurada; dispara cartuchos de casca usando Seda.",
      "Leve a Ferramenta Arruinada à Filha da Forja por 240 Rosários e 1 Metal de Forja. Só é possível escolher uma das três versões.",
    ),
    medalhao(4, 1, "No poço de fogo perto do Sino de Mergulho. Quebre a parede falsa a oeste do sino."),
    metal(
      3,
      1,
      "Na arena do inimigo voador flamejante. Também dá para chegar cedo pelo sul dos Campos Longínquos, quebrando uma parede perto do Sino Protetor.",
    ),
  ],

  "campos-longinquos": [
    pulga(
      "campos-longinquos",
      "Campos Longínquos",
      1,
      1,
      "Na sala com armadilha a oeste do Descanso do Peregrino.",
    ),
    pulga(
      "campos-longinquos",
      "Campos Longínquos",
      2,
      1,
      "No atalho entre a Via Campanária e o Descanso do Peregrino.",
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
      "Cria um escudo em volta de Hornet enquanto ela se cura.",
      "Sobre uma plataforma em uma sala ao sul dos Campos Longínquos.",
    ),
    ferramenta(
      "cinto-pesado",
      "Cinto Pesado",
      1,
      "Reduz o recuo dos golpes e o empurrão ao sofrer dano.",
      "Vendido por Mort, no Descanso do Peregrino, por 160 Rosários.",
    ),
    reliquia("pergaminho", 1, 1, "Escondido a leste da casa da Costureira."),
    medalhao(5, 1, "Vendido por Mort, no Descanso do Peregrino, por 150 Rosários."),
    medalhao(20, 3, "Logo atrás da entrada da sequência de memória da Skarrcantora Carmelita."),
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
      "Na sala secreta a nordeste da Casa do Meio do Caminho, onde fica Kratt.",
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
      "Infusão da Pulga",
      1,
      "Aumenta temporariamente a velocidade de movimento e de ataque.",
      "Recompensa de Grishkin ao concluir o desejo das Pulgas Perdidas.",
    ),
    ferramenta(
      "pimpilho",
      "Pimpilho",
      1,
      "Bolsinha que explode ao atingir algo ou quando o pavio queima.",
      "Fabricado em uma mesa na sala secreta ao norte do Lar de Yarnaby, à esquerda da torre oeste. Suba pelas paredes a partir do banco da Casa do Meio do Caminho. Custa 1 Metal de Forja.",
    ),
    ferramenta(
      "alfinete-triplo",
      "Alfinete Triplo",
      1,
      "Três alfinetes lançados de uma vez.",
      "Recompensa da sala de combate na extremidade leste do Pântano Cinzento, em uma caverna escondida acima do Lago dos Corbos.",
    ),
    reliquia("pergaminho", 2, 1, "Na seção subterrânea a leste da Casa do Meio do Caminho."),
    medalhao(6, 2, "Em um salto difícil na Casa do Meio do Caminho. Exige o Manto de Plumídio."),
    medalhao(
      7,
      1,
      "Nos esgotos escuros do Pântano Cinzento, cheios de ácaros agressivos. Chegando pela Via Campanária, mantenha-se na parte de cima.",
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
      "Vendido por Frey, em Campânula, por 270 Rosários, depois do desejo do Mensageiro Desaparecido.",
    ),
    ferramenta(
      "multiamarrador",
      "Multiamarrador",
      1,
      "Prolonga a Amarração e aumenta a cura.",
      "Vendido por Frey, em Campânula, por 880 Rosários, depois do desejo do Mensageiro Desaparecido.",
    ),
    ferramenta(
      "alfinete-longo",
      "Alfinete Longo",
      1,
      "Alfinete pesado, feito para perfurar cascas duras.",
      "Em uma pequena sala que aparece no mapa de Campânula, mas só é alcançada por Cascomadeira, atrás de um ninho de vespas.",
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
    medalhao(19, 3, "Acima do Lar de Hornet, alcançado com a Ascensão de Seda."),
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
      "bolsa-de-polipo",
      "Bolsa de Pólipo",
      1,
      "Aplica veneno de ação rápida às ferramentas equipadas.",
      "Recompensa do desejo do Rito do Pólipo: leve seis Corações de Pólipo a Grisradix, na pequena sala no centro de Cascomadeira.",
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
    carretel("degraus-devastados", 1, "Vendido por Grindle, nos Degraus Devastados, por 680 Rosários."),
    ferramenta(
      "picareta-ladra",
      "Picareta Ladra",
      1,
      "Rouba Rosários e Fragmentos de Casca dos inimigos e causa dano extra.",
      "Vendida por Grindle, nos Degraus Devastados, por 740 Rosários.",
    ),
    ferramenta(
      "marca-do-ladrao",
      "Marca do Ladrão",
      1,
      "Os inimigos soltam mais Rosários, mas Hornet perde alguns ao sofrer dano.",
      "Vendida por Grindle, nos Degraus Devastados, por 350 Rosários.",
    ),
    ferramenta(
      "dados-de-magnetita",
      "Dados de Magnetita",
      1,
      "Dados magnéticos que dizem trazer sorte.",
      "Recompensa de Lumble, o Sortudo, nos Degraus Devastados. No Ato 3, Grindle também os vende por 300 Rosários.",
    ),
    reliquia("cilindro", 2, 1, "Vendido por Grindle, nos Degraus Devastados, por 240 Rosários."),
    medalhao(
      10,
      1,
      "No Fosso dos Escultores de Areia: entre em um buraco um andar abaixo do caminho que leva à Alfinistra.",
    ),
    metal(4, 1, "Dentro de um fosso, antes da arena da Última Juíza."),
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
      "Frasco de Plasmium",
      1,
      "Concede vida acima do limite normal.",
      "Recompensa do desejo do Assistente do Alquimista, do Alquimista Zylotol, no Covil dos Vermes.",
    ),
    ferramenta(
      "bolsa-do-inseto-morto",
      "Bolsa do Inseto Morto",
      1,
      "Hornet mantém parte dos Rosários ao ser derrotada. No modo Alma de Aço, é substituída pela Sacola de Casca.",
      "No corpo de um inseto, em uma sala vigiada a nordeste do Covil dos Vermes.",
    ),
    medalhao(
      9,
      1,
      "Escondido no fim dos túneis de Plasmium. Pode ser pego durante o desejo do Assistente do Alquimista.",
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
      "Recompensa do desejo das Tripas de Barata, de Crull e Benjin, no Caminho dos Pecadores.",
    ),
    ferramenta(
      "bracelete-farpado",
      "Bracelete Farpado",
      1,
      "Aumenta o dano dos golpes de agulha, mas também o dano sofrido.",
      "Nos túneis do Caminho dos Pecadores.",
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
      "Estilingue Rápido",
      1,
      "Dobra o número de ferramentas arremessadas.",
      "Acima de um teto quebrável no Bilebrejo.",
    ),
    ferramenta(
      "anel-de-arremesso",
      "Anel de Arremesso",
      2,
      "Anel que ricocheteia entre inimigos e superfícies.",
      "Recompensa do desejo do Fim da Trilha, entregue por Shakra no Bilebrejo.",
    ),
    medalhao(
      17,
      2,
      "Na sala escura e infestada ao norte do Órgão Exaustor. Saindo do Órgão, vá para a direita, depois para o norte e para a esquerda.",
    ),
    medalhao(18, 2, "Escondido em um cadáver. Quebre a parede ao sul do banco secreto de Groal."),
  ],

  "areias-de-karak": [
    pulga(
      "areias-de-karak",
      "Areias de Karak",
      1,
      1,
      "No desafio de saltos da sala do centro-sul das Areias de Karak.",
    ),
    medalhao(11, 2, "No desafio de plataformas perto do Vigilante da Borda."),
  ],

  "grande-portao": [
    carretel("grande-portao", 1, "Atravesse as plataformas até o topo do mecanismo móvel do Grande Portão."),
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
      2,
      2,
      "Recompensa do desejo do Grande Sabor de Fiarlongo: leve todos os ingredientes pedidos ao Grande Gourmet.",
    ),
    medalhao(13, 2, "Na Grande Via Campanária, alcançada passando pelo Órgão Exaustor."),
  ],

  cantoclave: [
    mascara(
      "cantoclave",
      2,
      "Vendido por Jubilana, em Cantoclave, por 750 Rosários, depois do desejo da Mercadora Perdida.",
    ),
    carretel(
      "cantoclave",
      2,
      "Vendido por Jubilana, em Cantoclave, por 500 Rosários, depois do desejo da Mercadora Perdida.",
    ),
    metal(7, 2, "Vendido por Jubilana, em Cantoclave, por 180 Rosários, depois do desejo da Mercadora Perdida."),
    reliquia("mandamento", 2, 2, "Vendido em Cantoclave por 180 Rosários, depois do segundo desejo de Jubilana."),
    ferramenta(
      "extensor-de-carretel",
      "Extensor de Carretel",
      2,
      "Permite armazenar Seda extra.",
      "Vendido por Jubilana, em Cantoclave, por 720 Rosários, depois do desejo da Mercadora Perdida.",
    ),
    ferramenta(
      "garra-do-ascendente",
      "Garra do Ascendente",
      2,
      "Permite ficar parada agarrada a uma parede.",
      "Vendida por Jubilana, em Cantoclave, por 350 Rosários, depois do desejo da Mercadora Perdida.",
    ),
    ferramenta(
      "cordas-de-aranha",
      "Cordas de Aranha",
      2,
      "Amplia e fortalece os efeitos do Agulino.",
      "Vendidas por Jubilana, em Cantoclave, por 320 Rosários, depois do desejo da Mercadora Perdida.",
    ),
    ferramenta(
      "armador-de-armadilhas",
      "Armador de Armadilhas",
      3,
      "Deixa no chão uma runa de Seda que se inflama quando um inimigo encosta nela.",
      "Recompensa do desejo de Seda e Alma. Se for entregue ao Guardião em Cantoclave, ela é removida e não pode ser recuperada.",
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
      "Roda Dentada",
      2,
      "Lâmina circular que avança cortando os inimigos.",
      "Vendida pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 360 Rosários e 1 Metal de Forja.",
    ),
    ferramenta(
      "coroa-serrilhada",
      "Coroa Serrilhada",
      2,
      "Gira lâminas na barra do manto, ferindo os inimigos próximos.",
      "Vendida pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 230 Rosários e 1 Metal de Forja.",
    ),
    ferramenta(
      "apoio-de-escaravelho",
      "Apoio de Escaravelho",
      2,
      "Aumenta a flexibilidade e permite recuos rápidos.",
      "Vendido pelo Décimo Segundo Arquiteto, nas Claustroforjas, por 140 Rosários e 1 Metal de Forja.",
    ),
    ferramenta(
      "disparo-de-seda-arquiteto",
      "Disparo de Seda",
      2,
      "Arma das Tecelãs restaurada; dispara cartuchos de casca usando Seda.",
      "Leve a Ferramenta Arruinada ao Décimo Segundo Arquiteto por 130 Rosários e 1 Metal de Forja. Só é possível escolher uma das três versões.",
    ),
    ferramenta(
      "broca-do-escavador",
      "Broca do Escavador",
      2,
      "Leva Hornet para baixo enquanto destrói o que estiver no caminho.",
      "Encontrada no cenário das Claustroforjas.",
    ),
    reliquia("cilindro", 1, 2, "Em uma passagem lateral das Claustroforjas, perto da saída para o sul."),
    reliquia("pergaminho", 4, 2, "Atrás de uma parede falsa na primeira sala, do lado oeste."),
    medalhao(12, 2, "Na mesma passagem lateral das Claustroforjas onde fica o Cilindro de Salmo."),
    metal(6, 2, "No túnel de lava sob o Caldeirão."),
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
    oleo(
      1,
      2,
      "Ao fim de um quebra-cabeça de empurrar caixas nas Câmaras Sussurrantes, indicado pelo Mestre Alfineteiro Plinney.",
    ),
    ferramenta(
      "espelho-de-garra",
      "Espelho de Garra",
      2,
      "Emite um clarão que fere os inimigos próximos quando Hornet se cura.",
      "Recompensa por derrotar Trobbio no palco das Câmaras Sussurrantes.",
    ),
    ferramenta(
      "espelhos-de-garra",
      "Espelhos de Garra",
      3,
      "Versão melhorada, com dois espelhos e uma explosão mais forte.",
      "Derrote Trobbio Atormentado e conclua o desejo de Dor, Angústia e Miséria.",
    ),
    reliquia("cilindro", 4, 2, "Complete o trecho da superfície atrás de Cantoclave."),
    reliquia("cilindro", 5, 2, "No covil do Sentinela das Câmaras Cardinius."),
    ferramenta(
      "cilindro-sagrado",
      "Cilindro Sagrado",
      2,
      "Relíquia especial, necessária para os 100% do jogo.",
      "Recompensa do desejo da Melodia do Guardião das Câmaras.",
    ),
    medalhao(
      14,
      2,
      "Em uma sala escondida perto da saída leste para a superfície. Salte até as Câmaras pela borda leste e entre na sala à esquerda.",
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
      "Recompensa do desejo do Bálsamo para os Feridos: conclua-o e fale com Sherma.",
    ),
    ferramenta(
      "faixa-injetora",
      "Faixa Injetora",
      2,
      "Acelera a Amarração.",
      "No sudeste da Ala Branca.",
    ),
    reliquia("mandamento", 3, 2, "A oeste do poço do elevador. Exige a Chave Branca."),
    reliquia("mandamento", 4, 3, "A leste do poço do elevador, em uma seção alta alcançada com a Ascensão de Seda."),
  ],

  "saloes-supremos": [
    carretel(
      "saloes-supremos",
      2,
      "Chegue ao topo do poço mais à esquerda dos Salões Supremos. Exige Garra de Seda e Garra Aderente.",
    ),
    ferramenta(
      "mosca-dentada",
      "Mosca Dentada",
      2,
      "Companheira mecânica alada que ataca os inimigos próximos.",
      "Fabricada em uma mesa no meio dos Salões Supremos (terceira passagem à esquerda, subindo). Custa 1 Metal de Forja.",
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
      "Amarra de Reserva",
      2,
      "Guarda Seda suficiente para uma Amarração quando os recursos acabam.",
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
    pulga(
      "memorium",
      "Memorium",
      1,
      2,
      "No norte do Memorium. É a Pulga Grande, que precisa ser derrotada para ser libertada.",
    ),
    carretel(
      "memorium",
      2,
      "No poço mais largo do lado esquerdo. Atravesse a área cheia de espinhos e desça até um pouco abaixo da metade.",
    ),
    ferramenta(
      "voltvasos",
      "Voltvasos",
      2,
      "Esferas elétricas que podem ser lançadas ou cravadas para liberar energia.",
      "Encontrados no Memorium.",
    ),
    medalhao(15, 2, "No desafio das flores atiradoras, no terceiro andar do Memorium."),
  ],

  "mecanismo-vital": [
    carretel(
      "mecanismo-vital",
      2,
      "No fundo da região. Vá para a direita, desça mais, vença o inimigo, passe pelo portão e siga para a direita até o fim.",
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
      "Perto do atalho do Rochedo. Exige a Chave do Apóstata e a Chave do Indolente.",
    ),
    mascara(
      "o-rochedo",
      2,
      "Saindo do banco mais à esquerda, suba e vá para a direita pelo teto quebrável. Abra a fechadura com a Chave do Apóstata. Exige também Garra de Seda, Garra Aderente, Manto do Errante e Manto de Plumídio.",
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
    medalhao(16, 2, "Dentro do atalho do Rochedo. Exige a Chave do Apóstata."),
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
    mascara(
      "monte-plumidio-2",
      3,
      "A partir do meio da montanha, suba até o topo da seção e entre na sala escondida. Vá para a direita, quebre a obstrução e entre pelo teto, usando os inimigos como apoio. Exige Manto de Plumídio, Garra de Seda, Garra Aderente e Ascensão de Seda.",
    ),
    ferramenta(
      "cristal-de-memoria",
      "Cristal de Memória",
      2,
      "Ao sofrer dano, cria uma memória que se estilhaça em espinhos.",
      "Dentro de um bloco de gelo nos túneis do Monte Plumídio.",
    ),
    ferramenta(
      "disparo-de-seda-monte-plumidio",
      "Disparo de Seda",
      2,
      "Arma das Tecelãs restaurada; dispara cartuchos de casca usando Seda.",
      "Conserte a Ferramenta Arruinada na mesa de uma caverna secreta do Monte Plumídio, usando 1 Metal de Forja. Só é possível escolher uma das três versões.",
    ),
    ferramenta(
      "distintivo-de-alfinete",
      "Distintivo de Alfinete",
      2,
      "Reduz o tempo de carga do Golpe de Agulha.",
      "Recompensa ligada à Alfinistra: derrote-a ao norte do Rochedo e conclua o desejo da Determinação Fatal.",
    ),
  ],

  "canais-pestilentos": [
    pulga(
      "canais-pestilentos",
      "Canais Pestilentos",
      1,
      2,
      "No caminho secreto ao redor da Via Campanária. Exige a Garra de Seda.",
    ),
    ferramenta(
      "garra-longa",
      "Garra Longa",
      2,
      "Aumenta o alcance dos ataques de agulha.",
      "Recompensa do desejo do Banquete da Ninhada, da Caçadora, nos Canais Pestilentos.",
    ),
    ferramenta(
      "coroa-de-pureza",
      "Coroa de Pureza",
      2,
      "Repele as larvas de lama. Se quebrar, pode ser consertada em um banco.",
      "No leste dos Canais Pestilentos.",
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
      "Lanterna de Fogo-Fátuo",
      2,
      "Gera fogos-fátuos que queimam os inimigos, consumindo Seda.",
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
      "Luz Tecida",
      1,
      "Acelera a regeneração de Seda.",
      "Dentro da decoração pendurada na sala das Musgo-Mães, no extremo oeste do ninho. Aparece depois de derrotar as duas Musgo-Mães.",
    ),
    reliquia("harpa", 1, 1, "A leste do poço do elevador do ninho."),
  ],

  "ninho-de-tecela-cindril": [
    ferramenta(
      "tornozeleiras-de-seda-veloz",
      "Tornozeleiras de Seda Veloz",
      1,
      "Usam Seda para aumentar a velocidade da corrida.",
      "Na sala do extremo sudeste dos Campos Longínquos. Atravesse a sala correndo para liberá-las. Exige Agulino e Passo Veloz.",
    ),
    reliquia(
      "harpa",
      3,
      1,
      "No desafio de velocidade do Ninho de Tecelã Cindril. Exige Agulino e Infusão da Pulga.",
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

  "capela-da-bruxa": [
    reliquia(
      "efigie",
      3,
      1,
      "Na entrada da Capela da Bruxa. Depois de sair dela, siga para o leste.",
    ),
  ],

  "borda-dos-campos": [
    mascara(
      "borda-dos-campos",
      3,
      "Recompensa do desejo do Mais Rápido de Fiarlongo: vença o Mestre da Corrida Veloz nas três corridas. Exige Garra de Seda, Manto de Plumídio e Tornozeleiras de Seda Veloz.",
    ),
  ],

  "torre-de-corais": [
    ferramenta(
      "cortador-de-concha",
      "Cortador de Concha",
      3,
      "Lançada em ângulo, ricocheteia para atingir as presas.",
      "No santuário da Torre de Corais, ao norte das Areias de Karak.",
    ),
  ],

  voltninho: [
    ferramenta(
      "filamento-volt",
      "Filamento Volt",
      3,
      "Carrega as Habilidades de Seda com eletricidade.",
      "Recompensa por derrotar o Voltvyrm no Voltninho.",
    ),
  ],

  pulgatopia: [
    oleo(
      3,
      3,
      "Recompensa final da Caravana das Pulgas. No Ato 3, aceite o desejo do Êxtase do Fim no quadro de Campânula, encontre as pulgas nos Canais Pestilentos e vença os minijogos do Festival das Pulgas, em Pulgatopia.",
    ),
    ferramenta(
      "ovo-de-pulgalia",
      "Ovo de Pulgália",
      3,
      "Reduz o custo das Habilidades de Seda enquanto a vida está cheia.",
      "Presente do Mestre das Pulgas Mooshka depois de encontrar todas as 30 pulgas perdidas.",
    ),
    metal(8, 2, "Atrás do Lago Pálido, no extremo direito, depois de Pulgatopia. Exige o Manto de Plumídio."),
  ],
};
