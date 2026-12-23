import type { Area } from "../types";
import { SILKSONG_ITEMS, type SilksongItem } from "./silksongItems";
import { SILKSONG_WISHES } from "./silksongWishes";
import { SILKSONG_ABILITIES, SILKSONG_CRESTS } from "./silksongAbilities";

// Centraliza os caminhos das imagens. Os identificadores devem estar em minúsculas,
// sem acentos e com hífens no lugar dos espaços.
const imagePath = (category: string, fileName: string) =>
  `${import.meta.env.BASE_URL}imagens/silksong/${category}/${fileName}.png`;

export const SILKSONG_IMAGES = {
  area: (fileName: string) => imagePath("areas", fileName),
  npc: (fileName: string) => imagePath("npcs", fileName),
  boss: (fileName: string) => imagePath("bosses", fileName),
  item: (fileName: string) => imagePath("items", fileName),
  map: (fileName: string) => imagePath("mapas", fileName),
};

/** Seção das ilhas da Baía de Fiarlongo (card que abre o modal das ilhas).
 *  Imagem própria em public/imagens/silksong/areas/marabaixo.png. */
export const ISLANDS_SECTION = {
  name: "Marabaixo",
  image: SILKSONG_IMAGES.area("marabaixo"),
};

type WithImage<T> = T & { image: string };

/** Texto extra de um local que muda conforme o ato (exibido por botão "Ato N"). */
export type ActNote = {
  act: 2 | 3;
  /** Texto do botão no lugar de "Ato N" — usado para spoilers que não dependem do ato
   *  (ex.: o fim da história do Mar da Mágoa). */
  label?: string;
  text: string[];
};

type AreaWithImages = Omit<Area, "bosses" | "npcs" | "map"> & {
  /** Caminho do mapa individual da área, quando houver. */
  map?: string;
  /** Mudanças do local em atos posteriores; revelado apenas ao clicar no botão do ato. */
  actNotes?: ActNote[];
  /** Identifica subáreas e a região principal à qual pertencem. */
  secondary?: boolean;
  parent?: string;
  bosses: WithImage<NonNullable<Area["bosses"]>[number]>[];
  npcs: WithImage<NonNullable<Area["npcs"]>[number]>[];
  items?: SilksongItem[];
  enemies?: SilksongImageEntry[];
};

export type SilksongImageEntry = {
  id: string;
  name: string;
  description: string;
  image: string;
};

/*
 * REGRA DE SPOILER (revisão de textos)
 * - Locais do Ato 1: descrevem apenas conteúdo do Ato 1.
 * - Locais do Ato 2 (Cidadela): podem citar conteúdo até o Ato 2.
 * - Locais exclusivos do Ato 3 (Abismo, Memória Vermelha, Verdânia, Ninho de Absolom):
 *   podem citar conteúdo do Ato 3.
 * - Entradas (bosses/NPCs) exclusivas de um ato posterior continuam existindo,
 *   mas devem ser exibidas apenas na aba do seu respectivo ato.
 */

const SILKSONG_AREAS_BASE: AreaWithImages[] = [

  {
    id: "gruta-musgosa",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, uma seção antes fechada da Capela Arruinada passa a abrigar os Xamãs Caracóis, que ensinam a Elegia das Profundezas e orientam Hornet sobre os Corações Antigos.",
        ],
      },
    ],
    name: "Gruta Musgosa",
    image: SILKSONG_IMAGES.area("gruta-musgosa"),
    description: [
      "A Gruta Musgosa é a região em que Hornet desperta após sua queda em Fiarlongo. É uma rede de cavernas úmidas, cobertas por musgo e pequenas poças, que funciona como a primeira área de exploração do jogo. O caminho central leva ao Vale dos Ossos, enquanto passagens laterais escondem santuários e partes antigas do reino.",
      "A Capela Arruinada fica na parte alta da região e abriga a primeira grande batalha de Hornet. A região também guarda a área menor chamada Musgália.",
    ],
    bosses: [
      {
        name: "Musgo-Mãe",
        image: SILKSONG_IMAGES.boss("musgo-mae"),
        description:
          "A Musgo-Mãe é uma enorme criatura que protege a Capela Arruinada, na Gruta Musgosa.\n\nDurante a batalha, ela mergulha em direção ao chão e atravessa parte da arena; quando é ferida, também golpeia o teto, provocando a queda de pedras e criaturas.",
      }
    ],
    npcs: [],
  },
  {
    id: "vale-dos-ossos",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, o povoado aparece bastante danificado, embora alguns de seus serviços ainda possam ser utilizados.",
        ],
      },
    ],
    name: "Vale dos Ossos",
    image: SILKSONG_IMAGES.area("vale-dos-ossos"),
    description: [
      "O Vale dos Ossos é um pequeno povoado de peregrinos construído sobre uma formação de ossos e carapaças. Seus moradores chegaram a Fiarlongo em busca da Cidadela, mas muitos partiram ou desapareceram durante a jornada.",
      "O local funciona como um ponto seguro no começo da aventura: há comerciantes, um mural de desejos e acesso à Via Campanária.",
    ],
    bosses: [
      {
        name: "Tiranocrânio",
        image: SILKSONG_IMAGES.boss("tiranocranio"),
        spoiler: "Só leia depois de derrotar o primeiro chefe da Medula.",
        description:
          "O Tiranocrânio aparece inesperadamente no Vale dos Ossos durante o Ato 1, invadindo a vila e causando destruição. Durante o ataque, a criatura investe contra os habitantes e destrói o banco local, dando início a um confronto contra Hornet."
      },
    ],
    npcs: [
      {
        name: "Pebb",
        image: SILKSONG_IMAGES.npc("pebb"),
        description:
          "Pebb é um velho peregrino que se estabeleceu no Vale dos Ossos e mantém uma pequena loja para quem está começando a jornada rumo à Cidadela.\n\nSua loja oferece ferramentas e suprimentos úteis em troca de Rosários, ajudando Hornet a se preparar para as primeiras regiões perigosas.",
      },
      {
        name: "Musgo Druida",
        image: SILKSONG_IMAGES.npc("musgo-druida"),
        description:
          "O Musgo Druida é um habitante solitário de Musgália, ligado às plantas e aos antigos costumes da região.\n\nEle pede que Hornet reúna frutinhas de musgo e, em troca, oferece uma receita e um item relacionado aos seus conhecimentos.",
      },
      {
        name: "Pilby (Pequeno Peregrino)",
        image: SILKSONG_IMAGES.npc("pilby"),
        description:
          "Pilby é um pequeno peregrino que se prepara para seguir rumo à Cidadela. Hornet pode conversar com ele no povoado; seu destino depende do que acontece durante o início da jornada.",
      },
      {
        name: "Flick, o Reparador",
        image: SILKSONG_IMAGES.npc("flick"),
        description:
          "Flick é o responsável por consertos e construções no Vale dos Ossos. Ele organiza o Mural de Desejos do povoado e pede contribuições para reparar e melhorar as estruturas que ajudam os peregrinos.",
      },
      {
        name: "Senhor Cogumelo - 2 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "A segunda aparição do Senhor Cogumelo fica no Vale dos Ossos, numa plataforma acima da entrada do povoado, na saliência onde Shakra costumava ficar.\n\nToque a Needolin sobre os cogumelos azuis para que ele saia do chão e converse com ele para avançar o desejo.",
      },
    ],
  },
  {
    id: "medula",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, a região passa a abrigar um acampamento de sobreviventes.",
        ],
      },
    ],
    name: "A Medula",
    image: SILKSONG_IMAGES.area("medula"),
    description: [
      "A Medula é uma região subterrânea formada por ossos e carapaças de criaturas gigantes. Suas antigas estradas foram construídas para conduzir peregrinos em direção à Cidadela, mas hoje estão parcialmente destruídas e tomadas por criaturas hostis.",
      "É aqui que Hornet encontra Shakra, a cartógrafa, e enfrenta a Besta dos Sinos. Depois de derrotá-la, as Vias Campanárias passam a permitir viagens rápidas entre as estações já ativadas. A região também possui uma cela onde Grindle está preso.",
    ],
    bosses: [
      {
        name: "Besta dos Sinos",
        image: SILKSONG_IMAGES.boss("besta-dos-sinos"),
        description:
          "A Besta dos Sinos é uma criatura colossal encontrada na Medula, aprisionada em seda dentro de uma estação campanária.\n\nNo combate, ela permanece boa parte do tempo sob o solo e emerge em locais anunciados por nuvens de poeira.",
      },
      {
        name: "Tiranocrânio",
        image: SILKSONG_IMAGES.boss("tiranocranio"),
        description:
          "O Tiranocrânio é uma criatura gigantesca que permanece adormecida sob uma carapaça óssea na região da Medula.\n\nQuando desperta, investe repetidamente contra Hornet, salta e provoca desmoronamentos ao aterrissar.",
      },
    ],
    npcs: [
      {
        name: "Shakra",
        image: SILKSONG_IMAGES.npc("shakra"),
        description:
          "Shakra é uma cartógrafa habilidosa que percorre as regiões de Fiarlongo, vendendo mapas e ferramentas de orientação para viajantes.\n\nAlém de cartógrafa, Shakra é uma guerreira em busca de seu mestre desaparecido.",
      },
      {
        name: "Sherma",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Sherma é um peregrino que Hornet encontra na Medula, próximo ao portão que liga a região ao Vale dos Ossos. Ele canta e conversa sobre sua peregrinação rumo à Cidadela.\n\nDepois que Hornet abre a passagem e volta a falar com ele, Sherma segue viagem e pode ser encontrado em outras regiões de Fiarlongo.",
      },
      {
        name: "Grindle",
        image: SILKSONG_IMAGES.npc("grindle"),
        description:
          "Grindle é um viajante de hábitos suspeitos que acaba preso em uma cela na Medula.\n\nDepois de ser libertado, ele passa a percorrer Fiarlongo e oferece mercadorias, pistas e itens que não são encontrados nas lojas comuns.",
      },
      {
        name: "Loddie",
        image: SILKSONG_IMAGES.npc("loddie"),
        description:
          "Loddie é um personagem que se instala na Medula e oferece a Hornet uma atividade diferente das tarefas tradicionais de exploração.\n\nPara participar, Hornet precisa pagar Rosários e acertar os alvos do jogo.",
      },
      {
        name: "Mestre das Pulgas Mooshka",
        image: SILKSONG_IMAGES.npc("mestre-das-pulgas-mooshka"),
        description:
          "Mooshka é o líder da Caravana das Pulgas, inicialmente instalada na Medula. Ele pede que Hornet encontre as pulgas perdidas para reunir o grupo. Conforme a caravana avança pelo reino, Mooshka muda de região.",
      },
      {
        name: "Varga",
        image: SILKSONG_IMAGES.npc("varga"),
        description:
          "Varga é um integrante da Caravana das Pulgas que acompanha as mudanças de acampamento do grupo. Ele conversa com Hornet sobre a viagem e sobre os perigos encontrados pelos viajantes ao atravessar Fiarlongo.",
      },
    ],
  },
  {
    id: "trilha-de-skarr",
    name: "Trilha de Skarr",
    image: SILKSONG_IMAGES.area("trilha-de-skarr"),
    description: [
      "A Trilha de Skarr é uma rede de túneis e passagens rochosas dominada pelos Skarrs. O percurso é cheio de armadilhas, inimigos rápidos e caminhos estreitos, exigindo atenção durante a exploração.",
      "A Capela da Besta fica em uma das extremidades e guarda uma importante insígnia. A região também abriga comerciantes Skarr e oferece uma rota alternativa entre a Medula, as Docas Profundas e os Campos Longínquos.",
    ],
    bosses: [
      {
        name: "Besta-alada Selvagem",
        image: SILKSONG_IMAGES.boss("besta-alada-selvagem"),
        description:
          "A Besta-alada Selvagem é uma criatura agressiva que domina a Capela da Besta, na Trilha de Skarr.\n\nEla atravessa a arena em investidas horizontais e depois despenca do alto em sequência.",
      },
    ],
    npcs: [
      {
        name: "Skarr Manchado",
        image: SILKSONG_IMAGES.npc("skarr-manchado"),
        description:
          "O Skarr Manchado é um comerciante pertencente aos Skarrs, encontrado na Trilha de Skarr.\n\nEle mantém uma pequena loja e troca Rosários por itens úteis à exploração.",
      },
      {
        name: "Gilly",
        image: SILKSONG_IMAGES.npc("gilly"),
        description:
          "Gilly é uma viajante que percorre diferentes regiões de Fiarlongo investigando a natureza e procurando uma forma de ajudar sua terra natal.\n\nHornet pode encontrá-la em vários pontos do reino, às vezes escondida no cenário, e acompanhar o avanço de sua investigação.",
      },
      {
        name: "Shakra (Aliada)",
        image: SILKSONG_IMAGES.npc("shakra"),
        description:
          "Nesta passagem da Trilha de Skarr, Shakra deixa de atuar como cartógrafa e luta ao lado de Hornet durante o confronto contra os Skarrs. Essa participação é uma aparição diferente de seus encontros de comércio e de seu duelo opcional no Pântano Cinzento.",
      },
    ],
  },
  {
    id: "docas-profundas",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, o sino de mergulho da região passa a ser a rota de acesso ao Abismo, com a ajuda de Ballow, que conhece bem os mecanismos das docas.",
        ],
      },
    ],
    name: "Docas Profundas",
    image: SILKSONG_IMAGES.area("docas-profundas"),
    description: [
      "As Docas Profundas são uma antiga região industrial construída sobre lagos de lava. Forjas, plataformas e docas suspensas eram usadas para extrair e trabalhar materiais raros vindos das profundezas vulcânicas.",
      "A área é marcada por trabalhadores afetados pela Assombração e por máquinas ainda em funcionamento. Aqui Hornet encontra a Filha da Forja, aprende o Passo Veloz em um santuário das Tecelãs e enfrenta Tessela.",
    ],
    bosses: [
      {
        name: "Tessela",
        image: SILKSONG_IMAGES.boss("tessela"),
        description:
          "Tessela é uma espadachim habilidosa que cruza o caminho de Hornet nas Docas Profundas.\n\nSeu estilo combina estocadas rápidas, golpes em sequência, saltos com cortes diagonais e uma postura de aparada que responde a quem tenta atacá-la de frente.",
      },
      {
        name: "Arqui-irmãos Signis e Gron",
        image: SILKSONG_IMAGES.boss("arqui-irmaos-signis-e-gron"),
        description:
          "Signis e Gron são dois irmãos guerreiros que protegem uma passagem importante das Docas Profundas.\n\nA luta muda de ritmo conforme os irmãos se alternam e se apoiam.",
      },
    ],
    npcs: [
      {
        name: "Filha da Forja",
        image: SILKSONG_IMAGES.npc("filha-da-forja"),
        description:
          "A Filha da Forja é uma artesã das Docas Profundas, descendente de uma antiga linhagem de trabalhadores que dominava a fabricação de ferramentas.\n\nEla vende ferramentas e utiliza materiais como Rosários e Metal de Fabricação para criar ou aprimorar equipamentos de Hornet.",
      },
      {
        name: "Ballow",
        image: SILKSONG_IMAGES.npc("ballow"),
        description:
          "Ballow é um jovem trabalhador das Docas Profundas e ajudante da Filha da Forja.\n\nConhece bem os mecanismos e as estruturas das docas, e suas conversas ajudam a entender o dia a dia dos trabalhadores da região.",
      },
    ],
  },
  {
    id: "campos-longinquos",
    name: "Campos Longínquos",
    image: SILKSONG_IMAGES.area("campos-longinquos"),
    description: [
      "Os Campos Longínquos são uma vasta região de cavernas abertas, vegetação rasteira e correntes de vento ascendentes. Restos de criaturas gigantes podem ser vistos pelo cenário, lembrando que a região já abrigou formas de vida muito maiores.",
      "A Costureira vive em uma cabana suspensa e entrega o Manto do Errante, que permite planar e aproveitar as correntes de ar. A região também abriga a Estação de Descanso, a Caverna do Crânio e o enorme autômato Quarto Vozerio, que precisa ser derrotado para liberar a subida ao Pântano Cinzento.",
    ],
    bosses: [
      {
        name: "Quarto Vozerio",
        image: SILKSONG_IMAGES.boss("quarto-vozerio"),
        description:
          "O Quarto Vozerio é um enorme autômato construído pela Cidadela e encontrado nos Campos Longínquos.\n\nA batalha acontece sobre uma região de lava e exige atenção tanto ao corpo da máquina quanto às mãos que atacam a arena.",
      },
      {
        name: "Gurr, o Proscrito",
        image: SILKSONG_IMAGES.boss("gurr-o-proscrito"),
        description:
          "Gurr é um guerreiro proscrito que pode ser encontrado nos Campos Longínquos.\n\nSeus movimentos alternam saltos, giros e investidas pelo chão.",
      },
      {
        name: "Skarrcantora Carmelita",
        image: SILKSONG_IMAGES.boss("skarrcantora-carmelita"),
        description:
          "A Skarrcantora Carmelita é uma guerreira de destaque entre os Skarrs, cuja dança de combate combina elegância e violência.\n\nCarmelita gira e desfere cortes em sequência, lança foices que percorrem trajetórias curvas e mergulha como uma lâmina giratória.",
      },
      {
        name: "Besta-alada Selvagem",
        image: SILKSONG_IMAGES.boss("besta-alada-selvagem"),
        description:
          "A Besta-alada Selvagem reaparece nos Campos Longínquos em um confronto opcional, oferecendo uma segunda oportunidade de enfrentar a criatura depois da batalha da Capela da Besta.\n\nA criatura mantém suas investidas horizontais e sequências de mergulhos, mas nesta versão utiliza inimigos voadores para pressionar Hornet durante a luta.",
      },
    ],
    npcs: [
      {
        name: "Costureira",
        image: SILKSONG_IMAGES.npc("costureira"),
        description:
          "A Costureira é uma antiga guerreira que abandonou a ordem da Alfinistra e passou a viver de forma isolada nos Campos Longínquos.\n\nEla entrega a Hornet o Manto do Errante, que permite planar e aproveitar correntes de ar, e pode aprimorar o manto depois que a protagonista reúne os materiais pedidos em sua tarefa.",
      },
      {
        name: "Mort",
        image: SILKSONG_IMAGES.npc("mort"),
        description:
          "Mort é um comerciante que mantém um pequeno estabelecimento na Estação de Descanso, nos Campos Longínquos.\n\nEle vende equipamentos e itens que podem melhorar a preparação de Hornet, incluindo acessórios relacionados à capacidade de carregar ferramentas e à memória.",
      },
      {
        name: "Sherma (Descanso do Peregrino)",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Nos Campos Longínquos, Sherma aparece no Descanso do Peregrino, cantando e oferecendo palavras de conforto aos viajantes que interrompem a caminhada. Essa é uma das paradas de sua peregrinação antes de chegar à Cidadela.",
      },
      {
        name: "Senhor Cogumelo - 3 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "A terceira aparição do Senhor Cogumelo fica no extremo leste dos Campos Longínquos, perto do Ninho de Tecelã Cindril.\n\nToque a Needolin sobre os cogumelos azuis para que ele saia do chão e converse com ele para seguir para o próximo ponto.",
      },
    ],
  },
  {
    id: "pantano-cinzento",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, o reabastecimento do Tônico de Pulgas no caldeirão de Grishkin passa a ser gratuito.",
        ],
      },
    ],
    name: "Pântano Cinzento",
    image: SILKSONG_IMAGES.area("pantano-cinzento"),
    description: [
      "O Pântano Cinzento é uma extensa região de cavernas úmidas, campos sombrios e chuva constante. A água acumulada forma lagos e poças por toda a área, enquanto torres e passagens elevadas conectam diferentes partes do pântano.",
      "No centro fica a taverna Quase Lar, onde viajantes descansam e recebem informações. A região também abriga o Lago dos Corbos, a Capela do Ceifador e uma passagem para o Bosque dos Lumes. A saída em direção a Campânula é protegida pela Asa do Pântano.",
    ],
    bosses: [
      {
        name: "Asa do Pântano",
        image: SILKSONG_IMAGES.boss("asa-do-pantano"),
        description:
          "A Asa do Pântano é uma criatura voadora que caça nas torres e passagens elevadas do Pântano Cinzento.\n\nEla mergulha rente ao chão, ataca com as patas e arremessa lâminas giratórias que obrigam Hornet a ajustar constantemente sua posição.",
      },
      {
        name: "Pai Corbo",
        image: SILKSONG_IMAGES.boss("pai-corbo"),
        description:
          "O Pai Corbo é o líder da Corte dos Corbos e um dos confrontos mais marcantes ligados ao Pântano Cinzento.\n\nA batalha começa com ondas de adversários antes que o próprio Pai Corbo entre em ação.",
      },
      {
        name: "Shakra",
        image: SILKSONG_IMAGES.boss("shakra"),
        description:
          "Shakra é uma cartógrafa e guerreira que acompanha a jornada de Hornet por Fiarlongo.\n\nNo duelo opcional, Shakra usa anéis arremessados, teletransportes e ataques que cobrem diferentes partes da arena.",
      },
    ],
    npcs: [
      {
        name: "Creige",
        image: SILKSONG_IMAGES.npc("creige"),
        description:
          "Creige é o responsável pela taverna Quase Lar, no Pântano Cinzento.\n\nAlém de atender o balcão, Creige vende bebidas e néctar que ajudam Hornet durante a exploração.",
      },
      {
        name: "Nuu",
        image: SILKSONG_IMAGES.npc("nuu"),
        description:
          "Nuu é um jovem pesquisador que vive no andar superior da taverna Quase Lar, em Pântano Cinzento.\n\nNuu entrega a Hornet o Diário do Caçador e propõe a tarefa Insetos de Fiarlongo, incentivando a protagonista a registrar criaturas durante a jornada.",
      },
      {
        name: "Kratt",
        image: SILKSONG_IMAGES.npc("kratt"),
        description:
          "Kratt é um membro da Caravana das Pulgas que pode ser encontrado durante a jornada pelo Pântano Cinzento.\n\nDepois de ser resgatado, Kratt passa a oferecer um serviço de banho quente na caravana.",
      },
      {
        name: "Grishkin",
        image: SILKSONG_IMAGES.npc("grishkin"),
        description:
          "Grishkin é integrante da Caravana das Pulgas. Quando a caravana chega ao Pântano Cinzento, ele entrega a Hornet o Tônico de Pulgas e mantém um caldeirão que permite reabastecer a ferramenta.",
      },
      {
        name: "Yarnaby",
        image: SILKSONG_IMAGES.npc("yarnaby"),
        description:
          "Yarnaby é uma antiga médica de Campânula que vive isolada em seu Sino-Lar no Pântano Cinzento. Quando Hornet está amaldiçoada, Yarnaby oferece a tarefa Operação de Infestação e ajuda a remover o parasita com um procedimento especial.",
      },
      {
        name: "Senhor Cogumelo - 4 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "A quarta aparição do Senhor Cogumelo fica numa passagem secreta no alto do Pântano Cinzento, acima dos moinhos. Para chegar, suba as plataformas à esquerda da taverna Quase Lar, rumo à saída superior que leva ao Bosque dos Lumes.\n\nToque a Needolin sobre os cogumelos azuis para que ele saia do chão e converse com ele para avançar o desejo.",
      },
    ],
  },
  {
    id: "campanula",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, a cidade aparece parcialmente destruída, mas algumas construções e serviços continuam acessíveis.",
          "O Eremita do Sino também se revela ligado à família do Guardião, o que conecta seu papel ao desejo Alma e Seda e a um dos componentes do plano do Guardião.",
        ],
      },
    ],
    name: "Campânula",
    image: SILKSONG_IMAGES.area("campanula"),
    description: [
      "Campânula é uma cidade construída com sinos de vários tamanhos, instalada em torno de um veio de minério sonoro. Suas casas e construções refletem a antiga importância da música e dos sinos para os habitantes de Fiarlongo.",
      "A cidade possui lojas, casas que Hornet pode decorar e um Mural de Desejos. A Viúva tomou o controle do povoado, e derrotá-la liberta os habitantes e concede o Agulino.",
    ],
    bosses: [
      {
        name: "Viúva",
        image: SILKSONG_IMAGES.boss("viuva"),
        description:
          "A Viúva é a figura que mantém Campânula sob seu domínio por meio de fios e sinos.\n\nEla manipula os sinos presos ao teto, lança-se pelo ar e atravessa o chão deixando fios perigosos pelo caminho.",
      },
    ],
    npcs: [
      {
        name: "Frey",
        image: SILKSONG_IMAGES.npc("frey"),
        description:
          "Frey é a comerciante de Campânula e uma das responsáveis por manter a vida cotidiana da cidade depois que seus habitantes são libertados.\n\nEla vende mercadorias gerais e, com o avanço das tarefas da cidade, amplia o estoque para incluir móveis e decorações para o Sino-Lar de Hornet.",
      },
      {
        name: "Mestre Alfineteiro Plinney",
        image: SILKSONG_IMAGES.npc("mestre-alfineteiro-plinney"),
        description:
          "Plinney é o Mestre Alfineteiro de Campânula, um artesão especializado em trabalhar a agulha de Hornet.\n\nEle realiza melhorias na agulha, aumentando o dano causado por Hornet conforme ela reúne Rosários e materiais especiais, como o Óleo Pálido.",
      },
      {
        name: "Pavo",
        image: SILKSONG_IMAGES.npc("pavo"),
        description:
          "Pavo é o recepcionista de Campânula e costuma dar boas-vindas aos peregrinos que chegam à cidade. Depois que a Viúva é derrotada, ele participa da reconstrução do povoado e apresenta desejos ligados à restauração de Campânula.",
      },
      {
        name: "Buscadora de Relíquias Scrounge",
        image: SILKSONG_IMAGES.npc("scrounge"),
        description:
          "Scrounge é uma comerciante de Campânula que coleciona objetos históricos. Ela compra as relíquias encontradas por Hornet e paga por elas em Rosários, mantendo sua coleção protegida em seu Sino-Lar.",
      },
      {
        name: "Eremita do Sino",
        image: SILKSONG_IMAGES.npc("eremita-do-sino"),
        description:
          "O Eremita do Sino vive escondido sob Campânula, afastado da vida movimentada da cidade. É um morador discreto, que raramente recebe visitantes, e vale a pena conversar com ele sempre que Hornet passar pela região.",
      },
      {
        name: "Pescador Reed",
        image: SILKSONG_IMAGES.npc("pescador-reed"),
        description:
          "Reed é um morador de Campânula conhecido por sua atividade de pesca. Em determinado momento, ele parte para Cascomadeira em busca de alimento e pode ser reencontrado durante essa jornada.",
      },
      {
        name: "Mensageiros Tipp e Pill",
        image: SILKSONG_IMAGES.npc("tipp-and-pill"),
        description:
          "Tipp e Pill são irmãos que trabalham como mensageiros e passam a viver em Campânula depois que Hornet conclui as tarefas para reuni-los. A partir daí, oferecem entregas e serviços de transporte de encomendas para diferentes moradores de Fiarlongo.",
      },

      {
        name: "Sherma",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Sherma pode ser encontrado em Campânula depois que a Viúva é derrotada e os habitantes começam a retomar a cidade. Ele continua sua peregrinação e conversa com Hornet antes de seguir para outras partes do reino.",
      },
    ],
  },
  {
    id: "cascomadeira",
    name: "Cascomadeira",
    image: SILKSONG_IMAGES.area("cascomadeira"),
    description: [
      "Cascomadeira é uma região de floresta formada por troncos, cascas e estruturas vegetais que crescem sobre antigas ruínas. O caminho é vertical e cheio de plataformas naturais, flores perigosas e passagens protegidas por criaturas da mata.",
      "A Irmã Lasca guarda uma técnica essencial para escalar paredes, a Garra Aderente. A região também abriga rituais antigos conduzidos por Grisradix e uma passagem que leva aos Degraus Devastados.",
    ],
    bosses: [
      {
        name: "Irmã Lasca",
        image: SILKSONG_IMAGES.boss("irma-lasca"),
        description:
          "A Irmã Lasca é uma guardiã de Cascomadeira que protege uma técnica importante para a exploração de Fiarlongo.\n\nEla ataca a partir do alto, desferindo golpes descendentes e criando barreiras de vinhas espinhosas que limitam as rotas de fuga.",
      },
    ],
    npcs: [
      {
        name: "Tipp (Mensageiro Desaparecido)",
        image: SILKSONG_IMAGES.npc("tipp"),
        description:
          "Durante o desejo Meu Mensageiro Desaparecido, Tipp é encontrado em Cascomadeira, onde se perdeu enquanto transportava mercadorias. Hornet precisa ajudá-lo a voltar para Campânula; depois, ele se reúne ao irmão Pill e os dois passam a oferecer entregas.",
      },
    ],
  },
  {
    id: "degraus-devastados",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, Hornet pode enfrentar aqui o Garmond Perdido, uma versão corrompida e hostil do velho cavaleiro. A Alfinistra, por sua vez, deixa a região e se desloca para o Monte Plumídio, onde oferece um duelo final ligado ao desejo Resolução Fatal.",
        ],
      },
    ],
    name: "Degraus Devastados",
    image: SILKSONG_IMAGES.area("degraus-devastados"),
    description: [
      "Os Degraus Devastados são uma região árida e castigada por ventos fortes, localizada na aproximação do Grande Portão. Antigos recifes de coral secaram e se transformaram em plataformas frágeis, penhascos e passagens cobertas de areia.",
      "O percurso é uma longa escalada repleta de inimigos e obstáculos. Os Grandes Mosquicórnios guardam uma passagem importante, enquanto a Última Juíza protege a entrada principal da Cidadela. A região também abriga Grindle e outras personagens que podem ser encontradas durante a exploração.",
    ],
    bosses: [
      {
        name: "Grandes Mosquicórnios",
        image: SILKSONG_IMAGES.boss("grandes-mosquicornios"),
        description:
          "Os Grandes Mosquicórnios são duas criaturas enormes que bloqueiam a passagem nos Degraus Devastados, perto da rota para as Areias de Karak.\n\nEles atravessam a arena por túneis abertos nas paredes, no chão ou no teto, além de cuspirem conchas que ricocheteiam pelo cenário.",
      },
      {
        name: "Última Juíza",
        image: SILKSONG_IMAGES.boss("ultima-juiza"),
        description:
          "A Última Juíza é a guardiã que protege o Grande Portão, no topo dos Degraus Devastados. Só aceita o combate depois que Hornet toca os cinco Santuários dos Sinos.\n\nEla utiliza um turíbulo pesado como arma, golpeando o chão, lançando-o em arcos e girando-o para bloquear ferramentas.",
      },
      {
        name: "Garmond Perdido",
        image: SILKSONG_IMAGES.boss("garmond-perdido"),
        description:
          "Garmond Perdido é uma versão corrompida e hostil do velho cavaleiro que Hornet encontra durante sua peregrinação.\n\nEle utiliza a lança em golpes amplos, estocadas consecutivas e disparos de energia que descrevem arcos pelo cenário.",
      },
    ],
    npcs: [
      {
        name: "Lumble",
        image: SILKSONG_IMAGES.npc("lumble"),
        description:
          "Lumble é um peregrino que se estabeleceu nos Degraus Devastados e ficou conhecido por seus jogos de sorte.\n\nSeu jogo utiliza dados e apostas, permitindo que Hornet tente a sorte em troca de prêmios.",
      },
      {
        name: "Alfinistra",
        image: SILKSONG_IMAGES.npc("alfinistra"),
        description:
          "Alfinistra é uma antiga guerreira que vive nos Degraus Devastados e ensina a Hornet uma técnica de combate ligada ao uso do alfinete.",
      },
      {
        name: "Vidente de Aço Zi",
        image: SILKSONG_IMAGES.npc("steel-seer-zi"),
        description:
          "A Vidente de Aço Zi aparece exclusivamente no modo Alma de Aço, em uma área escondida dos Degraus Devastados. Ela pede que Hornet encontre sua vassala Sula por meio do desejo Uma Vassala Perdida e recompensa a conclusão da tarefa com uma Pedra de Crescimento.",
      },
      {
        name: "Sherma (Degraus Devastados)",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Nos Degraus Devastados, Sherma fica próximo a um banco junto à Via Campanária. É uma parada breve em sua jornada, na qual pode ser encontrado cantando e descansando antes de continuar em direção ao Grande Portão.",
      },
    ],
  },
  {
    id: "covil-dos-vermes",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, passagens da região ficam inundadas por Plasmium. O Alquimista Zylotol deixa tarefas que levam Hornet a investigar os efeitos dessa substância, e o confronto com Zango Plasmificado acontece aqui.",
        ],
      },
    ],
    name: "Covil dos Vermes",
    image: SILKSONG_IMAGES.area("covil-dos-vermes"),
    description: [
      "O Covil dos Vermes é uma rede de túneis instáveis e passagens estreitas, escavadas por criaturas subterrâneas. O terreno exige saltos precisos e atenção aos inimigos que se escondem nas paredes e no chão.",
      "A região conecta áreas da Gruta Musgosa e de Cascomadeira e esconde, em seu extremo oeste, o Ninho de Tecelã Karn.",
    ],
    bosses: [
      {
        name: "Zango Plasmificado",
        image: SILKSONG_IMAGES.boss("zango-plasmificado"),
        description:
          "Zango é o assistente do Alquimista Zylotol e acaba profundamente alterado pelo Plasmium que está sendo estudado no Covil dos Vermes.\n\nDurante a luta, Zango lança massas de Plasmium em arcos cada vez maiores e muda seu padrão de movimentação conforme perde energia.",
      },
    ],
    npcs: [
      {
        name: "Alquimista Zylotol",
        image: SILKSONG_IMAGES.npc("alquimista-zylotol"),
        description:
          "Zylotol é um alquimista que mantém um laboratório escondido no Covil dos Vermes e pesquisa as propriedades do Plasmium.\n\nEle envia Hornet para coletar materiais e investigar os efeitos do Plasmium, oferecendo frascos e melhorias relacionados à alquimia como recompensa.",
      },
    ],
  },
  {
    id: "caminho-dos-pecadores",
    name: "Caminho dos Pecadores",
    image: SILKSONG_IMAGES.area("caminho-dos-pecadores"),
    description: [
      "O Caminho dos Pecadores é uma rota perigosa nas alturas do Pântano Cinzento, marcada por celas, criaturas aprisionadas e passagens vigiadas. O local serve como um caminho alternativo para partes mais profundas de Fiarlongo.",
      "A área está ligada a cozinhas e instalações onde os habitantes são forçados a trabalhar. O cozinheiro Lugoli mantém uma arena própria e representa o principal confronto da região.",
    ],
    bosses: [
      {
        name: "Chef Desacreditada Lugoli",
        image: SILKSONG_IMAGES.boss("chef-desacreditada-lugoli"),
        description:
          "Lugoli é uma cozinheira desacreditada que comanda uma cozinha no Caminho dos Pecadores.\n\nAntes de alcançar a chef, Hornet precisa tocar o gongo e enfrentar os Roachservers que a protegem.",
      },
    ],
    npcs: [
      {
        name: "Crull",
        image: SILKSONG_IMAGES.npc("crull"),
        description:
          "Crull é um dos dois moradores encontrados em uma cabana no Caminho dos Pecadores.\n\nCrull aparece junto de Benjin e participa das interações e tarefas ligadas à pequena comunidade que formaram.",
      },
      {
        name: "Benjin",
        image: SILKSONG_IMAGES.npc("benjin"),
        description:
          "Benjin é o companheiro de Crull e divide com ele uma cabana no Caminho dos Pecadores.\n\nAs conversas com Benjin complementam as de Crull e ajudam Hornet a compreender os pequenos acontecimentos e necessidades dos habitantes da região.",
      },
      {
        name: "Styx",
        image: SILKSONG_IMAGES.npc("styx"),
        description:
          "Styx é uma criatura de grande porte que vive escondida no Caminho dos Pecadores e procura alguém forte a quem possa servir.\n\nEnquanto espera por esse protetor, Styx prepara um ninho de Silkeaters para oferecer alimento ao futuro senhor.",
      },
      {
        name: "Skynx",
        image: SILKSONG_IMAGES.npc("skynx"),
        description:
          "Skynx aparece exclusivamente no modo Alma de Aço, em uma passagem escondida do Caminho dos Pecadores, no lugar de Styx. Ele troca Silkeaters por Rosários; por isso, não aparece em uma partida comum.",
      },
      {
        name: "Pill (Mensageiro Desaparecido)",
        image: SILKSONG_IMAGES.npc("pill"),
        description:
          "Antes de se reunir a Tipp em Campânula, Pill pode ser encontrado no Caminho dos Pecadores durante a busca pelo irmão desaparecido. Depois que Hornet conclui a tarefa, os dois passam a trabalhar juntos como mensageiros em Campânula.",
      },
    ],
  },
  {
    id: "a-bruma",
    name: "A Bruma",
    image: SILKSONG_IMAGES.area("bruma"),
    description: [
      "A Bruma é um labirinto de corredores encobertos por uma névoa espessa. As passagens são semelhantes entre si e algumas rotas devolvem Hornet ao início, tornando a exploração confusa sem a orientação correta.",
      "A região conecta o Caminho dos Pecadores a outras áreas e protege a passagem em direção ao Órgão Exaustor. Não possui mapa próprio; a orientação depende de observar o ambiente e utilizar o Agulino nos pontos apropriados.",
    ],
    bosses: [],
    npcs: [],
  },
  {
    id: "bilebrejo",
    name: "Bilebrejo",
    image: SILKSONG_IMAGES.area("bilebrejo"),
    description: [
      "Bilebrejo é um pântano tóxico repleto de água contaminada, criaturas deformadas e estruturas tomadas por substâncias corrosivas. A travessia exige cuidado, pois alguns trechos impedem que Hornet se recupere normalmente.",
      "O Órgão Exaustor fica ligado à região e contém um confronto importante com Fantasma. Mais adiante, Groal, o Magnífico, protege uma área que exige o Manto de Plumídio. Os Canais Pestilentos e outras passagens escondidas também se conectam ao pântano.",
    ],
    bosses: [
      {
        name: "Groal, o Magnífico",
        image: SILKSONG_IMAGES.boss("groal-o-magnifico"),
        description:
          "Groal, o Magnífico, é uma criatura poderosa que domina Bilefúgio, nas profundezas de Bilebrejo.\n\nGroal cospe projéteis ácidos, suga Hornet em direção à boca e utiliza uma armadilha de espinhos que balança sob a água.",
      }
    ],
    npcs: [],
  },
  {
    id: "areias-de-karak",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, a Torre de Corais guarda uma memória do Rei Coral Khann, enfrentado no topo da torre depois de uma sequência de salas de combate.",
          "Em uma área escondida no meio-oeste da região, alcançada com o Impulso de Seda, Hornet pode tocar o Agulino perto de uma estátua e enfrentar o Vigilante da Borda.",
        ],
      },
    ],
    name: "Areias de Karak",
    image: SILKSONG_IMAGES.area("areias-de-karak"),
    description: [
      "As Areias de Karak são um deserto de coral que ocupa a parte oeste de Fiarlongo. A região já foi atravessada por um rio, mas a água desapareceu e deixou para trás formações ressecadas, tempestades de areia e ruínas da antiga Ordem de Karak.",
      "A entrada da região exige a Garra de Seda. A Torre de Corais fica nas Areias e guarda os restos do antigo rei de Karak; para chegar até ela, Hornet precisa vencer o Mosquicórnio Furioso, e em seu interior encontra a ferramenta Corta-concha. As Areias também escondem Voltninho, o ninho do Voltvyrm.",
    ],
    bosses: [
      {
        name: "Mosquicórnio Furioso",
        image: SILKSONG_IMAGES.boss("mosquicornio-furioso"),
        description:
          "O Mosquicórnio Furioso é uma criatura agressiva que guarda a rota para a Torre de Corais, nas Areias de Karak.\n\nEle escava o terreno e atravessa a arena em investidas que podem surgir das paredes, do piso ou do teto.",
      },
      {
        name: "Vigilante da Borda",
        image: SILKSONG_IMAGES.boss("vigilante-da-borda"),
        description:
          "O Vigilante da Borda é um antigo guerreiro que protege os limites de seu domínio nas Areias de Karak.\n\nEle utiliza uma lâmina enorme em golpes aéreos, sequências de cortes frontais e ataques que começam com recuos para enganar Hornet.",
      }
    ],
    npcs: [],
  },
  {
    id: "grande-portao",
    name: "Grande Portão",
    image: SILKSONG_IMAGES.area("grande-portao"),
    description: [
      "O Grande Portão é a entrada monumental da Cidadela. Ele separa os caminhos externos de Fiarlongo dos distritos internos e foi construído para controlar a chegada dos peregrinos.",
      "Hornet só chega aqui depois de derrotar a Última Juíza, no topo dos Degraus Devastados. Atravessar o portão marca o início do Ato 2 e a entrada na Cidadela.",
    ],
    bosses: [
      {
        name: "Nyleth",
        image: SILKSONG_IMAGES.boss("nyleth"),
        description:
          "Nyleth é uma guardiã associada a um santuário e a uma memória antiga de Fiarlongo.\n\nDurante a batalha, ela se prende às paredes, salta de um lado ao outro e ataca com pétalas, ondas de pólen e esferas espinhosas que surgem de baixo.",
      },
      {
        name: "Guardião do Santuário Seth",
        image: SILKSONG_IMAGES.boss("guardiao-do-santuario-seth"),
        act: 3,
        description:
          "Seth é o guardião de um santuário escondido no Grande Portão.\n\nEle combina golpes de alfinete com um escudo em forma de címbalo, usando sequências de estocadas, giros e arremessos que permitem reposicionar-se rapidamente.",
      },
    ],
    npcs: [
      {
        name: "Sherma",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Sherma aparece no centro da longa passagem do Grande Portão, ainda seguindo sua peregrinação em direção à Cidadela. O encontro mostra que ele conseguiu avançar pelos caminhos que levam à entrada da cidade.",
      },
    ],
  },
  {
    id: "saloes-harmonicos",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, Hornet pode derrotar a Devoradora de Sinos. Depois disso, a Besta dos Sinos retorna acompanhada de seus filhotes e ensina o Chamado da Besta, que permite voltar à estação de Via Campanária ativada mais recentemente.",
        ],
      },
    ],
    name: "Salões Harmônicos",
    image: SILKSONG_IMAGES.area("saloes-harmonicos"),
    description: [
      "Os Salões Harmônicos formam um dos maiores distritos da Cidadela. Seus corredores dourados, cortinas e salões ornamentados foram construídos para receber o Coro, cujas apresentações mantinham a música como parte central da vida da cidade.",
      "A região abriga a Cantoclave, um refúgio de sobreviventes com lojas e um Mural de Desejos, além de instalações como o spa e a grande estação Via Campanária. Também existem passagens para as Claustroforjas, as Câmaras Sussurrantes, o Mecanismo Vital e os Salões Supremos.",
    ],
    bosses: [
      {
        name: "Devoradora de Sinos",
        image: SILKSONG_IMAGES.boss("devoradora-de-sinos"),
        description:
          "A Devoradora de Sinos é uma criatura que ataca a rede de Vias Campanárias e ameaça interromper as viagens por Fiarlongo.\n\nDurante a batalha, diferentes partes do corpo aparecem separadamente: a cabeça cospe projéteis, a parte traseira lança bombas que ricocheteiam e as extremidades atacam quem se aproxima demais.",
      },
    ],
    npcs: [
      {
        name: "Sherma (Spa da Cidadela)",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Além de sua presença em Songclave, Sherma também pode ser encontrado no spa das Câmaras Corais. Nessa aparição, ele está descansando da peregrinação antes de se estabelecer entre os habitantes do refúgio.",
      },
      {
        name: "Mergwin, o Leal",
        image: SILKSONG_IMAGES.npc("mergwin"),
        description:
          "Mergwin é um peregrino ligado à missão Grande Sabor de Fiarlongo. Ele pede que Hornet reúna ingredientes especiais para preparar uma refeição destinada ao Grande Gourmet.",
      },
      {
        name: "Grande Gourmet",
        image: SILKSONG_IMAGES.npc("grande-gourmet"),
        description:
          "O Grande Gourmet aparece em Songclave depois que Hornet conclui a tarefa de Mergwin. Ele recebe e consome a refeição preparada com os ingredientes reunidos durante a missão.",
      },
      {
        name: "Filhotes da Besta",
        image: SILKSONG_IMAGES.npc("filhotes-da-besta"),
        description:
          "Depois que Hornet derrota o Devorador de Sinos no terceiro ato, a Besta dos Sinos retorna acompanhada de seus filhotes e ensina a Hornet o Chamado da Besta. Os filhotes podem ser convocados nas Vias Campanárias para levar Hornet de volta à estação ativada mais recentemente.",
      }
    ],
  },
  {
    id: "claustroforjas",
    name: "Claustroforjas",
    image: SILKSONG_IMAGES.area("claustroforjas"),
    description: [
      "As Claustroforjas são o complexo industrial subterrâneo da Cidadela. Grande parte do maquinário e da produção da cidade dependia das oficinas, forjas e mecanismos mantidos nesta região.",
      "A área possui setores a oeste e a leste, que se tornam acessíveis em momentos diferentes da jornada. Na parte oriental fica o Caldeirão, onde Hornet obtém a Garra de Seda. Os corredores também se conectam aos Salões Harmônicos, à Ala Branca e às Câmaras Sussurrantes.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Décimo Segundo Arquiteto",
        image: SILKSONG_IMAGES.npc("decimo-segundo-arquiteto"),
        description:
          "O Décimo Segundo Arquiteto é o último membro funcional de uma antiga ordem de construtores mecânicos da Cidadela.\n\nEm sua oficina nas Claustroforjas, negocia ferramentas em troca de Rosários e Metal de Fabricação e pode criar equipamentos especiais a partir de projetos recuperados.",
      },
      {
        name: "Loam",
        image: SILKSONG_IMAGES.npc("loam"),
        description:
          "Loam é um trabalhador encontrado nas Claustroforjas, ocupado com as tarefas repetitivas das máquinas da região. Suas falas ajudam a mostrar a rotina dos trabalhadores e as condições impostas pela Cidadela.",
      },
    ],
  },
  {
    id: "mecanismo-vital",
    name: "Mecanismo Vital",
    image: SILKSONG_IMAGES.area("mecanismo-vital"),
    description: [
      "O Mecanismo Vital é o coração mecânico da Cidadela, construído e mantido pelos Arquitetos. Suas engrenagens movimentam estruturas essenciais da cidade e controlam o elevador que leva ao Berço.",
      "Para alcançar o centro, Hornet precisa derrotar os Dançarinos Mecânicos. Mais adiante, um mecanismo e um enigma permitem aprender a Melodia do Arquiteto. Quando as três melodias da Cidadela são reunidas, o elevador para o Berço pode ser ativado.",
    ],
    bosses: [
      {
        name: "Dançarinos Mecânicos",
        image: SILKSONG_IMAGES.boss("dancarinos-mecanicos"),
        description:
          "Os Dançarinos Mecânicos são um par de autômatos que protegem o Mecanismo Vital.\n\nOs dois projetam linhas luminosas e avançam por elas em investidas coordenadas.",
      },
    ],
    npcs: [{
      name: "Estátuas Mecânicas",
      image: SILKSONG_IMAGES.npc("estatuas-mecanicas"),
      images: [
        SILKSONG_IMAGES.npc("estatuas-mecanicas"),
        SILKSONG_IMAGES.npc("estatuas-mecanicas-2"),
        SILKSONG_IMAGES.npc("estatuas-mecanicas-3"),
      ],
      description:
        "As Estátuas Mecânicas ficam no centro do Mecanismo Vital e guardam as melodias necessárias para alcançar o topo da Cidadela. Elas entregam a Hornet as tarefas relacionadas às melodias do Arquiteto, do Sentinela das Câmaras e do Condutor, além do objetivo de chegar à Coroa de Fiarlongo.",
    },
    {
      name: "Segundo Sentinela",
      image: SILKSONG_IMAGES.npc("segundo-sentinela"),
      description:
        "O Segundo Sentinela é encontrado inicialmente desativado em uma câmara escondida do Mecanismo Vital. Depois de receber o Coração Mecânico, desperta e passa a patrulhar diferentes setores da Cidadela, antes do confronto opcional nos Salões Supremos.",
    },
    ],
  },
  {
    id: "camaras-sussurrantes",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, Trobbio retorna em uma versão atormentada, com ataques parecidos com os do primeiro duelo, mas em combinações mais perigosas.",
        ],
      },
    ],
    name: "Câmaras Sussurrantes",
    image: SILKSONG_IMAGES.area("camaras-sussurrantes"),
    description: [
      "As Câmaras Sussurrantes são os arquivos da Cidadela, um conjunto de salas que preserva registros, partituras e objetos ligados à história do reino. O silêncio dos corredores contrasta com os mecanismos e instrumentos que ainda funcionam em algumas câmaras.",
      "O Sentinela das Câmaras Cardinius mantém parte do acervo, enquanto o palco de Trobbio ocupa outra seção da região. Para avançar na história, Hornet precisa recuperar um cilindro musical sagrado e aprender a melodia preservada nos arquivos.",
    ],
    bosses: [
      {
        name: "Garmond e Zaza",
        image: SILKSONG_IMAGES.boss("garmond-e-zaza"),
        description:
          "Garmond é um velho cavaleiro viajante acompanhado por Zaza, sua nobre companheira.\n\nQuando Hornet os reencontra nas Câmaras Sussurrantes, o encontro pode se transformar em um duelo amistoso.",
      },
      {
        name: "Trobbio",
        image: SILKSONG_IMAGES.boss("trobbio"),
        description:
          "Trobbio é um artista extravagante que transforma o combate em um espetáculo teatral.\n\nEle gira pelo cenário como um redemoinho, lança bombas brilhantes e cria círculos de fogos de artifício; também desaparece sob o piso e retorna em outro ponto.",
      },
      {
        name: "Trobbio Atormentado",
        image: SILKSONG_IMAGES.boss("trobbio-atormentado"),
        description:
          "O Trobbio Atormentado é a versão sombria do artista que Hornet já enfrentou nas Câmaras Sussurrantes.\n\nSeus ataques lembram os do primeiro duelo, mas aparecem em combinações mais perigosas: redemoinhos atravessam o palco, fogos de artifício formam linhas cruzadas e bombas ricocheteiam antes de explodir.",
      },
    ],
    npcs: [
      {
        name: "Sentinela das Câmaras Cardinius",
        image: SILKSONG_IMAGES.npc("sentinela-das-camaras-cardinius"),
        description:
          "Cardinius é o Sentinela das Câmaras Sussurrantes, responsável por preservar os registros e os conhecimentos reunidos pela Cidadela.\n\nEle negocia os Cilindros de Salmo encontrados por Hornet e pode reproduzir um cilindro sagrado para ensinar a Melodia do Sentinela das Câmaras.",
      },
      {
        name: "Garmond e Zaza",
        image: SILKSONG_IMAGES.npc("garmond-e-zaza"),
        description:
          "Garmond e Zaza são viajantes que percorrem Fiarlongo juntos: ele é um velho cavaleiro e ela é sua companheira, que o acompanha em sua jornada para libertar as terras da influência da Assombração.\n\nNas Câmaras Sussurrantes, Hornet pode conversar com os dois e aceitar um duelo amistoso que coloca à prova sua habilidade contra os movimentos coordenados da dupla.",
      },
    ],
  },
  {
    id: "ala-branca",
    name: "Ala Branca",
    image: SILKSONG_IMAGES.area("ala-branca"),
    description: [
      "A Ala Branca foi o setor médico da Cidadela. Suas salas abandonadas preservam equipamentos de cirurgia, instrumentos e vestígios de experimentos realizados nos habitantes da cidade.",
      "A região fica abaixo dos Salões Harmônicos e próxima às Claustroforjas. Os cirurgiões e os Funestos estão ligados aos procedimentos realizados ali, e uma sala trancada esconde o Sepulcro de Seda, uma criatura criada a partir das antigas experiências.",
    ],
    bosses: [
      {
        name: "Sepulcro de Seda",
        image: SILKSONG_IMAGES.boss("sepulcro-de-seda"),
        description:
          "O Sepulcro de Seda é uma criatura deformada encontrada na Ala Branca, em uma área ligada aos experimentos e aos restos orgânicos da Cidadela.\n\nA criatura avança de um lado ao outro da arena e arremessa corpos e detritos contra Hornet.",
      },
    ],
    npcs: [
      {
        name: "Sherma (Ala Branca)",
        image: SILKSONG_IMAGES.npc("sherma"),
        description:
          "Durante o desejo Bálsamo para o Desejo Ferido, Sherma desaparece de Songclave e fica escondido em uma sala secreta na Ala Branca. Hornet precisa seguir os rastros deixados por ele, encontrar a entrada oculta e derrotar os inimigos que o ameaçam. Depois da batalha, conversar novamente com Sherma conclui o resgate.",
      },
    ],
  },
  {
    id: "saloes-supremos",
    name: "Salões Supremos",
    image: SILKSONG_IMAGES.area("saloes-supremos"),
    description: [
      "Os Salões Supremos ficam acima dos Salões Harmônicos e abrigavam os Condutores e os membros de maior prestígio do Coro. As salas são amplas e luminosas, com fontes, riachos e quedas d'água que atravessam a arquitetura da Cidadela.",
      "O Fórum é uma das partes mais importantes da região. Depois de superar suas provas, Hornet pode aprender a Melodia do Condutor com Ballador. Os salões também guardam a estação Ventrícula e um confronto com o Segundo Sentinela.",
    ],
    bosses: [
      {
        name: "Segundo Sentinela",
        image: SILKSONG_IMAGES.boss("segundo-sentinela"),
        description:
          "O Segundo Sentinela é um autômato guerreiro preservado nas partes elevadas da Cidadela.\n\nEle luta com duas lâminas, alternando investidas, golpes diagonais, projéteis de vento e cortes carregados.",
      },
    ],
    npcs: [
      {
        name: "Ballador",
        image: SILKSONG_IMAGES.npc("ballador"),
        description:
          "Ballador é o Condutor responsável por parte das rotas e dos rituais musicais da Cidadela.\n\nAo encontrar Hornet, Ballador participa de tarefas relacionadas à Melodia do Condutor e à Coroa de Fiarlongo.",
      },
    ],
  },
  {
    id: "memorium",
    name: "Memorium",
    image: SILKSONG_IMAGES.area("memorium"),
    description: [
      "O Memorium é um espaço de preservação criado pelos Condutores para registrar e reproduzir a fauna de Fiarlongo. Seus ambientes artificiais representam diferentes regiões do reino e permitem observar criaturas de lugares distantes sem sair da Cidadela.",
      "O local reúne cenários inspirados na Gruta Musgosa, nas Areias de Karak, em Cascomadeira, nos Campos Longínquos, na Medula e no Pântano Cinzento. Uma passagem escondida conecta o Memorium aos Canais Pestilentos.",
    ],
    bosses: [],
    npcs: [{
      name: "Jubilana (Mercadora Perdida)",
      image: SILKSONG_IMAGES.npc("jubilana"),
      description:
        "Durante o desejo A Mercadora Perdida, Hornet procura Jubilana no Memorium depois que ela deixa Songclave para vasculhar os tesouros da Cidadela. Essa aparição registra sua participação específica na missão de resgate, diferente de sua função habitual como comerciante.",
    },
    ],
  },
  {
    id: "o-rochedo",
    name: "O Rochedo",
    image: SILKSONG_IMAGES.area("rochedo"),
    description: [
      "O Rochedo é uma prisão congelada e isolada, construída para manter criaturas perigosas e condenados longe do restante de Fiarlongo. Suas celas, corredores gelados e portões trancados formam uma área de exploração vertical.",
      "A região abriga a Progenitora e a Primeira Pecadora, além de chaves que abrem passagens internas. O Rochedo também é o único caminho para chegar ao Monte Plumídio.",
    ],
    bosses: [
      {
        name: "Progenitora",
        image: SILKSONG_IMAGES.boss("progenitora"),
        description:
          "A Progenitora é uma criatura monstruosa encontrada no Rochedo, uma prisão congelada e isolada do restante de Fiarlongo.\n\nEla lança massas pegajosas, salta em direção à heroína e libera moscas explosivas que ocupam o espaço de combate.",
      },
      {
        name: "Primeira Pecadora",
        image: SILKSONG_IMAGES.boss("primeira-pecadora"),
        description:
          "A Primeira Pecadora é uma figura aprisionada no Rochedo e associada às punições e aos segredos mais antigos da prisão.\n\nEla manipula agulhas e fios a distância, formando padrões que atravessam a arena, além de avançar com cortes e mergulhos rápidos.",
      },
    ],
    npcs: [
      {
        name: "Filhote da Ninhada",
        image: SILKSONG_IMAGES.npc("broodling"),
        description:
          "O Filhote da Ninhada aparece na arena da Progenitora depois que Hornet derrota a criatura e retorna ao local. Ele é uma cria da Progenitora e conversa sobre crescer e produzir novos ovos.",
      },
      {
        name: "Senhor Cogumelo - 5 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "A quinta aparição do Senhor Cogumelo fica no Rochedo, junto à arena da Primeira Pecadora, o chefe secreto da prisão.\n\nToque a Needolin sobre os cogumelos azuis para que ele saia do chão e converse com ele para seguir para o próximo ponto.",
      },
    ],
  },
  {
    id: "monte-fay",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, a Alfinistra pode ser encontrada no Monte Plumídio em um confronto final, ligado ao desejo Resolução Fatal.",
          "O Senhor Cogumelo também passa a aparecer na montanha, seguindo uma sequência de encontros por Fiarlongo que termina em uma tarefa especial.",
        ],
      },
    ],
    name: "Monte Plumídio",
    image: SILKSONG_IMAGES.area("monte-fay"),
    description: [
      "O Monte Plumídio é uma montanha gelada, formada por penhascos, cavernas de gelo e passagens expostas ao vento. O frio extremo ameaça Hornet durante a subida, tornando necessário procurar fontes de calor e planejar os saltos com cuidado.",
      "No cume, Hornet encontra Plumídio e recebe o Manto de Plumídio, que permite realizar um segundo salto no ar e protege contra o frio. O Fabricante de Máscaras também vive na montanha.",
    ],
    bosses: [
      {
        name: "Alfinistra",
        image: SILKSONG_IMAGES.boss("alfinistra-boss"),
        description:
          "A Alfinistra é uma antiga guerreira e mestra das técnicas de alfinete, encontrada no Monte Fay.\n\nSeus ataques combinam leques de alfinetes lançados do chão e do ar, investidas com uma agulha dourada e mergulhos diagonais.",
      },
    ],
    npcs: [
      {
        name: "Plumídio",
        image: SILKSONG_IMAGES.npc("plumidio"),
        description:
          "Plumídio é uma criatura antiga que vive no alto do Monte Fay e guarda uma técnica relacionada ao voo e às correntes de ar.\n\nQuando Hornet utiliza o Agulino no dispositivo de afinação, Plumídio responde ao chamado e concede o Manto de Plumídio, uma habilidade que permite planar e alcançar áreas elevadas.",
      },
      {
        name: "Fabricante de Máscaras",
        image: SILKSONG_IMAGES.npc("fabricante-de-mascaras"),
        description:
          "O Fabricante de Máscaras vive em uma cabana isolada no Monte Fay e dedica sua vida à criação de máscaras para os habitantes de Fiarlongo.\n\nEm suas conversas, compartilha conhecimentos sobre a história das máscaras e sobre o passado do reino.",
      },
      {
        name: "Senhor Cogumelo - 6 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "A sexta aparição do Senhor Cogumelo fica no cume do Monte Plumídio, onde ele faz companhia a Plumídio, a grande criatura alada do topo.\n\nFalar com ele aqui leva à última parte do trajeto, acima do Berço.",
      },
    ],
  },
  {
    id: "canais-pestilentos",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, Runt, uma cria menor da ninhada da Caçadora, pode ser encontrado nos Canais Pestilentos caso o desejo Banquete da Ninhada não tenha sido concluído antes. Ele pede alimentos para crescer e inicia o desejo Banquete do Pequeno.",
        ],
      },
    ],
    name: "Canais Pestilentos",
    image: SILKSONG_IMAGES.area("canais-pestilentos"),
    description: [
      "Os Canais Pestilentos são antigos aquedutos contaminados que passam sob partes da Cidadela. A água poluída, os corredores estreitos e as criaturas que vivem nos canais tornam a travessia perigosa.",
      "A região possui ligações escondidas com o Memorium e com Bilebrejo. É possível encontrar Vog, a Coroa da Pureza e uma passagem para Pulgatopia, o refúgio associado à caravana de pulgas.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Vog",
        image: SILKSONG_IMAGES.npc("vog"),
        description:
          "Vog é um caçador de pulgas que percorre Fiarlongo procurando integrantes perdidos da Caravana.\n\nDepois de encontrar a caravana, Vog oferece informações e marcadores que indicam locais onde outras pulgas podem estar escondidas.",
      },
      {
        name: "Caçadora",
        image: SILKSONG_IMAGES.npc("cacadora"),
        description:
          "A Caçadora é uma figura dedicada a rastrear e enfrentar as criaturas mais perigosas de Fiarlongo.\n\nSuas tarefas conduzem a protagonista por áreas contaminadas e passagens onde vivem criaturas especialmente agressivas.",
      },
      {
        name: "Runt",
        image: SILKSONG_IMAGES.npc("runt"),
        description:
          "Runt é uma cria menor da ninhada da Caçadora, encontrada nos Canais Pestilentos durante o terceiro ato caso o desejo Banquete da Ninhada não tenha sido concluído anteriormente. Ele pede alimentos para crescer e inicia o desejo Banquete do Pequeno.",
      }
    ],
  },
  // Expansão Mar da Mágoa (Sea of Sorrow) — área principal das ilhas (as ilhas ficam no fim da lista,
  // com `island: true` e `parent: "baia-de-fiarlongo"`).
  {
    id: "baia-de-fiarlongo",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, se a Baía ainda não tiver sido descoberta, o desejo «O Mar Esquecido», do mural de Campânula, indica o caminho até ela.",
        ],
      },
    ],
    name: "Baía de Fiarlongo",
    image: SILKSONG_IMAGES.area("baia-de-fiarlongo"),
    description: [
      "A Baía de Fiarlongo é a cidade portuária do Marabaixo, castigada por tempestades, com docas de madeira e fortes armados com canhões. Tem bancos, a loja de Lulena, um mural de desejos e a Barqueira, que leva Hornet às ilhas avistadas pelas lunetas do mar.",
      "O acesso abre a partir da metade do Ato 2: no extremo leste dos Dutos Pútridos, perto de Pulgatopia, quebre a parede escondida do Lago Pálido e examine os restos na capela à beira-mar.",
    ],
    bosses: [
      {
        name: "Capitão Sangrezul",
        image: SILKSONG_IMAGES.boss("capitao-sangrezul"),
        description:
          "O Capitão Sangrezul é o líder dos piratas que dominam o mar da Baía de Fiarlongo e o responsável pela emboscada que leva Hornet até a cidade.\n\nO primeiro confronto acontece na própria Baía, quando Hornet retorna depois de recuperar o que lhe foi tomado. O capitão volta a enfrentá-la mais tarde, no fim da expansão.",
      },
    ],
    npcs: [
      {
        name: "Lulena",
        image: SILKSONG_IMAGES.npc("lulena"),
        description:
          "Lulena é a comerciante da Baía de Fiarlongo. Ela vende o mapa da Baía e os mapas de cada ilha, além de ferramentas e suprimentos como o Trextante, o Medalhão Memorial, a Chave Simples, Fragmentos e Colares de Rosários.",
      },
      {
        name: "Barqueira",
        image: SILKSONG_IMAGES.npc("barqueira"),
        description:
          "A Barqueira fica atracada no lado direito da cidade e leva Hornet de barco até as ilhas, cobrando Rosários por viagem.\n\nNo começo, só as Ilhas Gêmeas, a Enseada Mariscada e A Concha Salgada estão disponíveis. Novos destinos entram na lista à medida que Hornet avista outras ilhas pelas lunetas ou avança nos desejos da expansão.",
      },
      {
        name: "Brack",
        image: SILKSONG_IMAGES.npc("brack"),
        description:
          "Brack é um dos habitantes da Baía de Fiarlongo, encontrado na cidade portuária durante a passagem de Hornet pela região.",
      },
    ],
  },
  {
    id: "ninho-de-tecela-atla",
    name: "Ninho de Tecelã Atla",
    image: SILKSONG_IMAGES.area("ninho-de-tecela-atla"),
    description: [
      "O Ninho de Tecelã Atla é um antigo abrigo das Tecelãs, escondido atrás de uma passagem na extremidade leste da Gruta Musgosa. A entrada é protegida por um mecanismo que reage ao Agulino.",
      "O interior guarda relíquias e técnicas antigas da ordem. Em uma de suas câmaras, Hornet enfrenta duas Musgo-Mães; a vitória permite obter a ferramenta Teceleve e avançar em direção a outros segredos das Tecelãs.",
    ],
    bosses: [
      {
        name: "Musgo-Mães",
        image: SILKSONG_IMAGES.boss("musgo-maes"),
        description:
          "As Musgo-Mães são duas versões da guardiã da Gruta Musgosa, encontradas juntas no interior do Ninho de Tecelã Atla.\n\nAs duas utilizam mergulhos rasantes e golpes contra o teto, que fazem cair estalactites sobre a arena.",
      },
    ],
    npcs: [
      {
        name: "Eva",
        image: SILKSONG_IMAGES.npc("eva"),
        description:
          "Eva é uma criatura artificial criada pelas Tecelãs a partir de runas e materiais de carapaça.\n\nAo interagir com Hornet, Eva revela informações sobre a natureza da protagonista e oferece melhorias relacionadas ao brasão e às técnicas de combate.",
      },
    ],
  },
  {
    id: "bosque-dos-lumes",
    name: "Bosque dos Lumes",
    image: SILKSONG_IMAGES.area("bosque-dos-lumes"),
    description: [
      "O Bosque dos Lumes é uma pequena floresta escura alcançada por uma rota de balões a partir do Pântano Cinzento. O caminho é ocupado por insetos em chamas e por vegetação que esconde perigos em meio à pouca luz.",
      "O Pai da Chama está ligado aos mistérios do bosque. O único banco da região fica suspenso dentro de um saco, e a exploração exige cuidado com as criaturas que atacam de surpresa.",
    ],
    bosses: [
      {
        name: "Pai da Chama",
        image: SILKSONG_IMAGES.boss("pai-da-chama"),
        description:
          "O Pai da Chama é uma entidade ligada aos fogos-fátuos que habitam o Bosque dos Lumes.\n\nO combate começa com a destruição das lanternas presas aos seus braços, enquanto o núcleo continua convocando pequenos lumes.",
      },
    ],
    npcs: [],
  },
  {
    id: "o-berco",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, o Berço aparece devastado, e partes do local ficam bloqueadas por escombros.",
        ],
      },
    ],
    name: "O Berço",
    image: SILKSONG_IMAGES.area("berco"),
    description: [
      "O Berço é o ponto mais alto de Fiarlongo e o local onde a Grande Mãe Seda permanece adormecida. O acesso é liberado ao tocar a Melodia Tríplice no elevador do Mecanismo Vital.",
      "Ao chegar, Hornet precisa enfrentar Tessela novamente antes de alcançar o cume. A região conduz aos acontecimentos decisivos da história.",
    ],
    bosses: [
      {
        name: "Tessela",
        image: SILKSONG_IMAGES.boss("tessela2"),
        description:
          "Tessela retorna no Berço para um duelo decisivo, agora com movimentos mais rápidos e combinações ampliadas em relação ao confronto das Docas Profundas.\n\nEla encadeia investidas, cortes consecutivos e giros com maior velocidade, além de responder a certos golpes com uma aparada imediata.",
      },
      {
        name: "Grande Mãe Seda",
        image: SILKSONG_IMAGES.boss("grande-mae-seda"),
        description:
          "A Grande Mãe Seda é a soberana da Cidadela e a fonte primordial da seda que atravessa Fiarlongo.\n\nNo confronto, ela utiliza lâminas flutuantes, fios que cruzam a arena e ataques que varrem o chão enquanto se desloca.",
      },
    ],
    npcs: [],
  },
  {
    id: "o-abismo",
    name: "O Abismo",
    image: SILKSONG_IMAGES.area("abismo"),
    description: [
      "O Abismo é uma região profunda e sombria, localizada no ponto mais baixo de Fiarlongo. Suas cavernas são dominadas pelo Vazio e escondem um lago formado por essa substância.",
      "O acesso é feito pelo sino de mergulho das Docas Profundas, que Ballow ajuda a operar no terceiro ato. Nas profundezas, Hornet encontra o Impulso de Seda, habilidade necessária para alcançar áreas elevadas e concluir a jornada. O Abismo também abriga o confronto final do desfecho verdadeiro.",
    ],
    bosses: [
      {
        name: "Tessela Perdida",
        image: SILKSONG_IMAGES.boss("tessela-perdida"),
        description:
          "Tessela Perdida é a versão tomada pela ruína da espadachim que Hornet enfrentou anteriormente.\n\nEla mergulha no solo e reaparece perto de Hornet, avança pelo ar, utiliza tentáculos de seda e combina cortes giratórios com sequências rápidas de golpes.",
      },
    ],
    npcs: [
      {
        name: "Grande Mãe Seda",
        image: SILKSONG_IMAGES.npc("grande-mae-seda-2"),
        description:
          "A Grande Mãe Seda é a soberana da Cidadela e a origem primordial da seda que percorre Fiarlongo.\n\nSua presença como figura narrativa no Abismo permite compreender melhor as consequências de seu poder e o papel que desempenha no destino da protagonista.",
      },
    ],
  },
  {
    id: "verdania",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, a passagem no Lago dos Corbos se abre. Tocando a Elegia das Profundezas perto do Príncipe Verde, Hornet entra na memória da Verdânia Perdida, o reino em seu auge.",
          "Na memória, Hornet enfrenta criaturas que representam a fauna e os antigos protetores do reino, como o Cervo-pálido, e por fim os Dançarinos do Trevo, que deixam o Coração Confluído, capaz de substituir um dos Corações Antigos. Depois dessa luta, a memória fica inacessível; colete os orbes antes.",
        ],
      },
    ],
    name: "Verdânia",
    image: SILKSONG_IMAGES.area("verdania"),
    description: [
      "Verdânia é um reino em ruínas, escondido atrás de uma passagem no Lago dos Corbos. O lugar preserva vestígios de uma antiga civilização e guarda uma memória ligada ao Príncipe Verde.",
      "Atenção: para liberar a Verdânia completa no Ato 3, Hornet precisa conversar com o Príncipe Verde duas vezes ainda no Ato 2: primeiro a oeste do Spa da Cidadela e depois na sala do Mecanismo Vital onde enfrentou os Dançarinos Mecânicos. Sem essas conversas, ele não vai para Verdânia e a área pode ficar inacessível.",
    ],
    bosses: [
      {
        name: "Cervo-pálido",
        image: SILKSONG_IMAGES.boss("cervo-palido"),
        description:
          "O Cervo-pálido é uma criatura rara encontrada em Verdânia e ligada às memórias preservadas daquele território.\n\nDurante o desafio, ela grita e convoca pares de projéteis de folhas que percorrem a arena em trajetórias circulares.",
      },
      {
        name: "Dançarinos do Trevo",
        image: SILKSONG_IMAGES.boss("dancarinos-do-trevo"),
        description:
          "Os Dançarinos do Trevo são dois guardiões ligados à memória perdida de Verdânia.\n\nEles projetam feixes luminosos e avançam seguindo as linhas que desenham, alternando investidas individuais e ataques coordenados.",
      },
    ],
    npcs: [
      {
        name: "Príncipe Verde",
        image: SILKSONG_IMAGES.npc("principe-verde"),
        description:
          "O Príncipe Verde é um viajante de Verdânia que aparece em diferentes momentos da jornada, sempre marcado por sua ligação com a antiga região e com a ideia de penitência.\n\nEle está associado à memória perdida de Verdânia e ao desafio dos Dançarinos do Trevo.",
      },
    ],
  },
  {
    id: "memoria-vermelha",
    name: "Memória Vermelha",
    image: SILKSONG_IMAGES.area("memoria-vermelha"),
    description: [
      "A Memória Vermelha é uma sequência especial do terceiro ato, acessada depois que Hornet reúne os Corações Antigos e retorna aos Xamãs Caracóis. O ritual transporta Hornet para um mundo onírico carmesim, formado por lembranças e fragmentos de seu passado.",
      "A região combina desafios de plataforma e combate e revela acontecimentos importantes sobre a origem de Hornet e de Fiarlongo. Concluir a sequência abre o caminho para o encerramento da história e concede a Flor-da-Eternidade, uma flor capaz de proteger contra o Vazio.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Xamãs Caracóis",
        image: SILKSONG_IMAGES.npc("xamas-caracois"),
        description:
          "Os Xamãs Caracóis são membros de uma antiga tradição que conhece os rituais, a seda e as artes ancestrais de Fiarlongo.\n\nEm sua passagem pela Gruta Musgosa, ensinam a Elegia das Profundezas e orientam Hornet sobre os Corações Antigos.",
      },
      {
        name: "Herrah",
        image: SILKSONG_IMAGES.npc("herrah"),
        description:
          "Herrah é uma das figuras ligadas ao passado de Hornet e à história dos Sonhadores de Hallownest.\n\nA aparição não representa uma personagem que vive atualmente em Fiarlongo, mas uma lembrança importante para a compreensão da trajetória de Hornet.",
      },
      {
        name: "Vespa",
        image: SILKSONG_IMAGES.npc("vespa"),
        description:
          "Vespa é uma figura do passado ligada à história de Hallownest e às memórias que Hornet carrega consigo.\n\nPor surgir como lembrança, Vespa não atua como uma comerciante ou personagem de missão no presente.",
      },
      {
        name: "Dama Branca",
        image: SILKSONG_IMAGES.npc("dama-branca"),
        description:
          "A Dama Branca é uma figura central no passado de Hallownest e uma das personagens cuja história está diretamente ligada à origem de Hornet.\n\nComo as demais figuras dessa memória, sua aparição tem função narrativa e não oferece serviços ou comércio.",
      },
    ],
  },
  // Áreas secundárias — mantidas separadas das regiões principais e vinculadas
  // ao respectivo ID principal por meio de `parent`.
  {
    id: "capela-arruinada",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, a capela recebe novas aparições. A Dama da Capela passa a ser encontrada dentro da Capela Arruinada, e os Xamãs Caracóis se refugiam em uma seção antes fechada, onde ensinam a Elegia das Profundezas.",
          "Depois dos acontecimentos de Alma e Seda, o Guardião se reúne à família no local, e o Senhor Cogumelo também pode ser encontrado ali durante sua sequência de aparições por Fiarlongo.",
        ],
      },
    ],
    name: "Capela Arruinada",
    image: SILKSONG_IMAGES.area("capela-arruinada"),
    description: [
      "A Capela Arruinada é uma antiga igreja coberta de musgo e marcada por símbolos em espiral, localizada na Gruta Musgosa. Seus andares inferiores servem de abrigo para criaturas da região, enquanto um banco oferece um ponto de descanso para Hornet.",
      "No andar superior, Hornet enfrenta a Musgo-Mãe.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Dama da Capela",
        image: SILKSONG_IMAGES.npc("dama-da-capela"),
        description:
          "A Dama da Capela é a zeladora da Capela Arruinada e a primeira personagem que Hornet encontra em Fiarlongo.\n\nEla aparece inicialmente acima da capela e depois retorna à arena da Musgo-Mãe.",
      },
      {
        name: "Xamãs Caracóis",
        image: SILKSONG_IMAGES.npc("xamas-caracois"),
        description:
          "No Ato 3, os Xamãs Caracóis se refugiam em uma seção antes fechada da Capela Arruinada.\n\nEles ensinam a Elegia das Profundezas, pedem que Hornet reúna os Corações Antigos e conduzem a protagonista a uma memória antiga.",
      },
      {
        name: "Guardião",
        image: SILKSONG_IMAGES.npc("guardiao"),
        description:
          "No Ato 3, depois de deixar Cantoclave, o Guardião se reúne à família na Capela Arruinada. Essa aparição acontece após os acontecimentos de Alma e Seda e marca seu retorno ao refúgio de origem.",
      },
      {
        name: "Senhor Cogumelo - 1 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "O Senhor Cogumelo é uma figura misteriosa que reaparece em diferentes pontos de Fiarlongo durante o Ato 3. Nesta primeira aparição, ele surge numa sala logo abaixo da superfície, no caminho para a Capela Arruinada, entre dois bancos e marcada por cogumelos azuis no chão.\n\nEle só aparece depois que Hornet aceita o desejo Passing of the Age, na tábua de charadas no extremo leste dos Canais Pestilentos. Na maioria dos pontos é preciso tocar a Needolin sobre os cogumelos azuis para que ele saia do chão. Converse com ele para seguir para a próxima aparição.",
      },
    ],
    secondary: true,
    parent: "gruta-musgosa",
  },
  {
    id: "necrosseo",
    name: "Necrósseo",
    image: SILKSONG_IMAGES.area("necrosseo"),
    description: [
      "O Necrósseo é um vasto cemitério situado além da Capela Arruinada, onde foram enterrados peregrinos que morreram durante suas jornadas. É possível chegar até ele pelo Covil dos Vermes, depois de abrir uma porta com Chave Simples, ou pela parte superior da capela usando a Garra Aderente.",
      "No modo Alma de Aço, Sula pode ser encontrada em uma passagem a oeste da Capela do Peregrino, após avançar no desejo Uma Vassala Perdida. Ao concluir esse encontro, Hornet enfrenta a Sombra da Invocação, chefe exclusivo desse modo.",
    ],
    bosses: [
      {
        name: "Sombra da Invocação",
        image: SILKSONG_IMAGES.boss("sombra-da-invocacao"),
        description:
          "A Sombra da Invocação é um chefe exclusivo do modo Alma de Aço, criado por Sula ao concluir o desejo Uma Vassala Perdida. A criatura é uma massa de máscaras antigas animadas pelo Vazio e precisa ser derrotada para concluir o encontro com Sula.",
      }
    ],
    npcs: [
      {
        name: "Sula",
        image: SILKSONG_IMAGES.npc("sula"),
        description:
          "Sula é uma personagem encontrada em Bonegrave exclusivamente no modo Alma de Aço, depois que Hornet investiga os locais indicados pela Vidente de Aço Zi. Ao encontrá-la, Hornet interrompe um ritual ligado ao desejo Uma Vassala Perdida; depois do confronto, pode permitir que Sula fuja em vez de forçá-la a retornar à sua superior.",
      }
    ],
    secondary: true,
    parent: "vale-dos-ossos",
  },
  {
    id: "ninho-de-tecela-cindril",
    name: "Ninho de Tecelã Cindril",
    image: SILKSONG_IMAGES.area("ninho-de-tecela-cindril"),
    description: [
      "O Ninho de Tecelã Cindril é um antigo abrigo das Tecelãs escondido no extremo leste dos Campos Longínquos. Sua entrada fica atrás de uma porta que só se abre com o Agulino.",
      "No interior, Hornet precisa atravessar placas de pressão em sequência, mantendo a velocidade para acionar as luzes do mecanismo. Ao concluir o desafio, encontra uma ferramenta que aumenta a velocidade de corrida em troca de Seda.",
    ],
    bosses: [],
    npcs: [],
    secondary: true,
    parent: "campos-longinquos",
  },
  {
    id: "ninho-de-tecela-karn",
    name: "Ninho de Tecelã Karn",
    image: SILKSONG_IMAGES.area("ninho-de-tecela-karn"),
    description: [
      "O Ninho de Tecelã Karn é um antigo santuário das Tecelãs, hoje abandonado e tomado pelas criaturas que infestam o Covil dos Vermes. Ele fica no extremo oeste da região, em uma entrada situada sobre uma plataforma elevada que exige a Garra de Seda para ser alcançada.",
      "O local apresenta um desafio de plataforma que termina diante de um túmulo das Tecelãs. Ao concluir o percurso, Hornet pode obter uma técnica de seda que dispara um dardo contra os inimigos.",
    ],
    bosses: [],
    npcs: [],
    secondary: true,
    parent: "covil-dos-vermes",
  },
  {
    id: "ninho-de-tecela-murglin",
    name: "Ninho de Tecelã Murglin",
    image: SILKSONG_IMAGES.area("ninho-de-tecela-murglin"),
    description: [
      "O Ninho de Tecelã Murglin fica no extremo sudeste do Bilebrejo e pode ser acessado por uma porta que se abre com o Agulino. Diferentemente de outros ninhos, encontra-se em estado de grande deterioração, tomado por Muckmaggots e pela vegetação do pântano.",
      "No centro do local está uma Ferramenta Arruinada, que pode ser levada para reparo e transformada em uma ferramenta capaz de disparar projéteis de seda.",
    ],
    bosses: [],
    npcs: [],
    secondary: true,
    parent: "bilebrejo",
  },
  {
    id: "ninho-de-tecela-absolom",
    name: "Ninho de Tecelã Absolom",
    image: SILKSONG_IMAGES.area("ninho-de-tecela-absolom"),
    description: [
      "O Ninho de Tecelã Absolom é uma instalação das Tecelãs escondida na parte inferior e a leste do Abismo. Para chegar até sua entrada, Hornet precisa atravessar um lago de tentáculos do Vazio e superar um trecho de plataformas; a porta também exige o uso do Agulino.",
      "Nas profundezas do ninho está o túmulo de uma Tecelã que concede o Impulso de Seda, habilidade necessária para deixar o Abismo. O local também guarda caminhos laterais e registros ligados aos estudos das Tecelãs sobre o Vazio.",
    ],
    bosses: [],
    npcs: [],
    secondary: true,
    parent: "o-abismo",
  },
  {
    id: "capela-da-bruxa",
    name: "Capela da Bruxa",
    image: SILKSONG_IMAGES.area("capela-da-bruxa"),
    description: [
      "A Capela da Bruxa é uma área subterrânea localizada na parte leste de Cascomadeira. Hornet é levada para esse lugar após concluir o desejo Rito do Renascimento, quando Grisradix a captura e a prende entre as raízes da capela.",
      "Ao escapar, Hornet descobre que foi amaldiçoada pela Flor Retorcida, recebendo uma insígnia amaldiçoada que impede o uso de ferramentas e habilidades de seda. A saída também revela uma passagem anteriormente inacessível que conecta Cascomadeira à Medula."
    ],
    bosses: [],
    npcs: [
      {
        name: "Grisradix",
        image: SILKSONG_IMAGES.npc("grisradix"),
        description:
          "Grisradix é uma criatura semelhante a uma raiz que vive em Cascomadeira e preserva rituais antigos ligados à vegetação da região.\n\nEle apresenta a Hornet ritos relacionados ao pólen e às plantas, incluindo o Rito do Pólipo, e pode oferecer itens que ampliam as possibilidades de exploração.",
      },
    ],
    secondary: true,
    parent: "cascomadeira",
  },
  {
    id: "borda-dos-campos",
    name: "Borda dos Campos",
    image: SILKSONG_IMAGES.area("borda-dos-campos"),
    description: [
      "A Borda dos Campos é uma sala localizada no extremo leste dos Campos Longínquos, acessível por uma rota que passa pela Marcha dos Caçadores e depende da habilidade Impulso de Seda.",
      "É lá que Hornet encontra o Mestre da Corrida Veloz, que oferece três provas e, depois, um desafio final. Vencer a última corrida concede uma lembrança especial.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Mestre da Corrida Veloz",
        image: SILKSONG_IMAGES.npc("mestre-da-corrida-veloz"),
        description:
          "O Mestre da Corrida Veloz espera Hornet na Borda dos Campos, no extremo leste dos Campos Longínquos.\n\nEle propõe três provas de velocidade e, depois de concluí-las, oferece uma última corrida que concede uma lembrança especial.",
      }
    ],
    secondary: true,
    parent: "campos-longinquos",
  },
  {
    id: "cantoclave",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, o Guardião parte para a Capela Arruinada e Sherma assume a responsabilidade de cuidar dos refugiados que permanecem em Cantoclave.",
        ],
      },
    ],
    name: "Cantoclave",
    image: SILKSONG_IMAGES.area("cantoclave"),
    description: [
      "Cantoclave é um refúgio para peregrinos situado no canto nordeste dos Salões Harmônicos. O abrigo ganha vida depois que Hornet toca o sino do Primeiro Santuário, passando a receber viajantes que precisam descansar durante a jornada.",
      "O local é administrado pelo Guardião. Jubilana instala sua loja, Sherma ajuda os feridos e Garmond e Zaza também podem ser encontrados descansando no abrigo.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Jubilana",
        image: SILKSONG_IMAGES.npc("jubilana"),
        description:
          "Jubilana instala sua loja em Cantoclave depois que o refúgio começa a receber peregrinos.\n\nEla vende itens em troca de Rosários e pode deixar o local durante a missão A Mercadora Perdida.",
      },
      {
        name: "Guardião",
        image: SILKSONG_IMAGES.npc("guardiao"),
        description:
          "O Guardião é o responsável por organizar Songclave, um abrigo para peregrinos que se estabelece nas Câmaras Corais depois que Hornet toca o sino do Primeiro Santuário. Ele administra o Mural de Desejos e pede recursos para fortalecer o refúgio.",
      },
      {
        name: "Sherma",
        image: SILKSONG_IMAGES.npc("sherma-2"),
        description:
          "Em Cantoclave, Sherma ajuda os peregrinos feridos e oferece palavras de conforto a quem chega ao abrigo.",
      },
      {
        name: "Garmond e Zaza",
        image: SILKSONG_IMAGES.npc("garmond-e-zaza"),
        description:
          "Garmond e Zaza também descansam em Cantoclave, o refúgio de peregrinos dos Salões Harmônicos. Essa é uma aparição tranquila da dupla, diferente do duelo amistoso que pode ocorrer nas Câmaras Sussurrantes.",
      }
    ],
    secondary: true,
    parent: "saloes-harmonicos",
  },
  {
    id: "veio-brilhoso",
    name: "Veio Brilhoso",
    image: SILKSONG_IMAGES.area("veio-brilhoso"),
    description: [
      "O Veio Brilhoso é uma caverna cristalina escondida nas profundezas do Monte Plumídio. Suas paredes e passagens são compostas por cristais de gelo, formando um ambiente brilhante e congelante.",
      "Para encontrar essa região, Hornet precisa utilizar a habilidade Impulso de Seda em uma rocha flutuante sobre a água, próxima ao grande abismo do Monte Plumídio. Dentro da caverna, é necessário superar um desafio de plataformas, utilizando os inimigos como apoio para alcançar o topo e obter um Fragmento de Máscara."
    ],
    bosses: [],
    npcs: [],
    secondary: true,
    parent: "monte-fay",
  },
  {
    id: "torre-de-corais",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, depois de obter o Corta-concha, Hornet pode usar a Elegia das Profundezas diante do trono para entrar em uma memória da torre.",
          "Na memória, o percurso inclui quatro salas seguidas de combate; no topo, Hornet enfrenta o Rei Coral Khann e, ao vencê-lo, recebe o Coração Encrustado, um dos Corações Antigos.",
        ],
      },
    ],
    name: "Torre de Corais",
    image: SILKSONG_IMAGES.area("torre-de-corais"),
    description: [
      "A Torre de Corais fica na parte oeste das Areias de Karak. Em seu interior, Hornet encontra o corpo ressecado do Rei Khann sentado em um trono, cercado pelos restos de seus guardas.",
      "Para entrar na torre, Hornet precisa vencer o Mosquicórnio Furioso. Lá dentro, em um santuário, fica o Corta-concha, uma ferramenta que ricocheteia ao ser lançada em ângulo.",
    ],
    bosses: [
      {
        name: "Rei Coral Khann",
        image: SILKSONG_IMAGES.boss("rei-coral-khann"),
        description:
          "Khann foi o soberano da antiga Ordem de Karak, um reino de guerreiros que ergueu sua identidade em torno do combate e das formações de coral.\n\nO Rei Coral controla o próprio coral, fazendo pilares e espinhos irromperem do chão e do teto em padrões que mudam durante a luta.",
      }
    ],
    npcs: [],
    secondary: true,
    parent: "areias-de-karak",
  },
  {
    id: "orgao-exaustor",
    name: "Órgão Exaustor",
    image: SILKSONG_IMAGES.area("orgao-exaustor"),
    description: [
      "O Órgão Exaustor é uma enorme estrutura localizada no extremo oeste do Bilebrejo. A construção expulsa para as regiões ao redor os resíduos produzidos pela Cidadela e só pode ser alcançada passando pela Bruma, durante a rota alternativa do primeiro ato.",
      "Dentro da estrutura, Hornet enfrenta uma criatura conhecida como Phantom. Ao vencê-la, aprende uma nova técnica de combate e libera um elevador que leva à Cidadela.",
    ],
    bosses: [
      {
        name: "Fantasma",
        image: SILKSONG_IMAGES.boss("fantasma"),
        description:
          "Fantasma é uma criatura melancólica encarregada de lidar com os resíduos sufocantes da Cidadela.\n\nEla combina estocadas rápidas, arremessos do alfinete e uma postura de defesa que pune quem ataca sem observar.",
      }
    ],
    npcs: [],
    secondary: true,
    parent: "bilebrejo",
  },
  {
    id: "voltninho",
    name: "Voltninho",
    image: SILKSONG_IMAGES.area("voltninho"),
    description: [
      "Voltninho é uma subárea das Areias de Karak formada por túneis revestidos de corais eletrificados. Sua entrada fica no alto de uma ponte, alcançada a partir da estação Via Campanária dos Degraus Devastados depois que o atalho correspondente é aberto.",
      "No interior dos túneis, Hornet enfrenta Voltvyrm e recebe o Filamento de Volt. Depois de derrotar o chefe, Nuu pode aparecer na arena examinando os restos da criatura.",
    ],
    bosses: [
      {
        name: "Voltvyrm",
        image: SILKSONG_IMAGES.boss("voltverme"),
        description:
          "Voltvyrm é um ninho de vermes carregados de eletricidade que habita as profundezas de Voltninho.\n\nO chefe ataca com descargas elétricas e zonas de dano que são anunciadas por sinais luminosos antes de atingirem a arena. Ao derrotá-lo, Hornet recebe o Filamento de Volt.",
      }
    ],
    npcs: [
      {
        name: "Nuu",
        image: SILKSONG_IMAGES.npc("nuu"),
        description:
          "Depois de derrotar Voltvyrm, Hornet pode retornar à arena de Voltninho e encontrar Nuu examinando os restos da criatura. Essa aparição é posterior ao confronto e não substitui seu encontro habitual na taverna Quase Lar, em Pântano Cinzento.",
      }
    ],
    secondary: true,
    parent: "areias-de-karak",
  },
  {
    id: "pulgatopia",
    actNotes: [
      {
        act: 3,
        text: [
          "No Ato 3, Mooshka organiza o Festival das Pulgas, com jogos de malabarismo, esquiva e salto que desafiam Hornet a obter a maior pontuação, oferecendo Óleo Pálido como recompensa. Varga e Kratt participam dos desafios.",
          "Seth também pode aparecer após os encontros necessários e a conclusão de Êxtase do Fim, participando do festival com pontuações mais altas que as dos demais.",
        ],
      },
    ],
    name: "Pulgatopia",
    image: SILKSONG_IMAGES.area("pulgatopia"),
    description: [
      "Pulgatopia é o acampamento definitivo da Caravana das Pulgas, estabelecido junto ao Lago Pálido, nos Canais Pestilentos. A caravana se muda para lá depois que Hornet visita o lago e resgata 22 pulgas.",
      "O local reúne Mooshka, Varga, Grishkin, Kratt e Vog, que passam a oferecer seus serviços aos viajantes.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Mestre das Pulgas Mooshka",
        image: SILKSONG_IMAGES.npc("mestre-das-pulgas-mooshka"),
        description:
          "No terceiro ato, Mooshka reaparece em Pulgatopia para organizar o Festival das Pulgas. Nesta etapa, sua função é diferente da liderança da caravana: ele desafia Hornet a obter a maior pontuação nos jogos de malabarismo, esquiva e salto, oferecendo Óleo Pálido como recompensa.",
      },
      {
        name: "Varga",
        image: SILKSONG_IMAGES.npc("varga"),
        description:
          "Varga integra a Caravana das Pulgas e pode ser encontrado em Pulgatopia quando o grupo estabelece seu acampamento definitivo junto ao Lago Pálido.",
      },
      {
        name: "Grishkin",
        image: SILKSONG_IMAGES.npc("grishkin"),
        description:
          "Grishkin acompanha a Caravana das Pulgas até Pulgatopia. Ele é responsável pelo Tônico de Pulgas e mantém o serviço de reabastecimento da ferramenta durante a jornada do grupo.",
      },
      {
        name: "Kratt",
        image: SILKSONG_IMAGES.npc("kratt"),
        description:
          "Kratt é um dos integrantes da Caravana das Pulgas e acompanha o grupo até Pulgatopia. Ele mantém o serviço de banho quente.",
      },
      {
        name: "Vog",
        image: SILKSONG_IMAGES.npc("vog"),
        description:
          "Vog é a caçadora de pulgas da caravana. Depois de ser encontrada nos Canais Pestilentos, ela acompanha o grupo até Pulgatopia e pode ajudar Hornet a localizar pulgas que ainda faltam no mapa.",
      },
      {
        name: "Seth",
        image: SILKSONG_IMAGES.npc("seth-npc"),
        description:
          "Depois de ser derrotado no Grande Portão e reencontrado em diferentes pontos de Fiarlongo, Seth pode aparecer em Pulgatopia após a conclusão de Êxtase do Fim. Ele participa do Festival das Pulgas com pontuações mais altas que as dos demais integrantes.",
      }
    ],
    secondary: true,
    parent: "canais-pestilentos",
  },
  {
    id: "aldeia-distante",
    name: "Aldeia Distante",
    image: SILKSONG_IMAGES.area("aldeia-distante"),
    description: [
      "A Aldeia Distante é uma região secreta na superfície de Pharloom, acima do Berço: uma antiga vila abandonada, com construções em ruínas e vestígios de uma população atraída para as profundezas do reino pelos Tecelões. O local é silencioso e misterioso, e revela um pouco mais sobre o passado de Pharloom.",
      "Para chegar, Hornet precisa estar no Ato 3 e alcançar o Berço. Perto de onde se obtêm as Unhas Pálidas, ela usa o Impulso de Seda em uma passagem secreta no alto, que leva às Cavernas da Fronteira. Lá, um longo desafio de plataformas, com escaladas, saltos com a agulha e Clawline, leva até a superfície, onde fica a Aldeia Distante."
    ],
    bosses: [],
    npcs: [
      {
        name: "Senhor Cogumelo - 7 aparição",
        image: SILKSONG_IMAGES.npc("senhor-cogumelo"),
        act: 3,
        description:
          "A última aparição do Senhor Cogumelo fica na Aldeia Distante, acima do pico do Berço, depois do último desafio de plataformas do trajeto.\n\nAo falar com ele aqui, Hornet conclui o desejo Passing of the Age, que rende a conquista de mesmo nome e uma cena secreta depois dos créditos, se o jogo for terminado.",
      },
    ],
    secondary: true,
    parent: "o-berco",
  },

  // =====================================================================
  // ILHAS — Baía de Fiarlongo (expansão Mar da Mágoa)
  // Não entram na lista de áreas principais nem na de secundárias: abrem pelo
  // modal "Ilhas" da Baía de Fiarlongo. A ordem abaixo é a ordem do modal.
  // =====================================================================
  {
    id: "ilhas-gemeas",
    name: "Ilhas Gêmeas",
    image: SILKSONG_IMAGES.area("ilhas-gemeas"),
    access: "Barqueira da Baía (25 Rosários), disponível desde o início.",
    description: [
      "As Ilhas Gêmeas são uma das três ilhas disponíveis logo na primeira viagem de barco a partir da Baía de Fiarlongo. É uma ilha curta, formada por um trecho de plataformas que sobe até o topo.",
      "No alto da ilha há uma luneta. Ao usá-la, Hornet avista o Recife Baixocorte, que passa a aparecer na lista de destinos da Barqueira — sem passar por aqui, não é possível chegar ao recife.",
    ],
    bosses: [],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "enseada-mariscada",
    name: "Enseada Mariscada",
    image: SILKSONG_IMAGES.area("enseada-mariscada"),
    access: "Barqueira da Baía (30 Rosários), disponível desde o início.",
    description: [
      "A Enseada Mariscada é um trecho de litoral alto, guardado por enormes mariscos. Algumas dessas criaturas sopram correntes de ar que Hornet usa para alcançar as plataformas mais altas.",
      "No topo da enseada fica uma luneta coberta de gosma. Depois de limpá-la com alguns golpes, ela revela Gamorga, a ilha tomada pela tempestade.",
    ],
    bosses: [],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "a-concha-salgada",
    name: "A Concha Salgada",
    image: SILKSONG_IMAGES.area("a-concha-salgada"),
    access: "Barqueira da Baía (15 Rosários), disponível desde o início.",
    description: [
      "A Concha Salgada é uma taverna construída sobre um navio, ponto de encontro de marinheiros e viajantes do mar. O local tem um banco, jogos de azar e moradores que oferecem desejos e informações sobre outras ilhas.",
      "Conversar com os frequentadores da taverna libera novos destinos, como Os Pilares e a Jangada dos Linheiros. Uma luneta no local também ajuda a revelar outras ilhas.",
    ],
    bosses: [
      {
        name: "Abersham, o Insaciável",
        image: SILKSONG_IMAGES.boss("abersham-o-insaciavel"),
        description:
          "Abersham, o Insaciável, é uma criatura voraz que ameaça a taverna da Concha Salgada.\n\nO primeiro confronto acontece aqui e termina com Abersham sendo afugentado, não derrotado. A caçada continua mais tarde nos Pilares, ligada a um desejo de Grande Caçada.",
      },
    ],
    npcs: [
      {
        name: "Lheiro",
        image: SILKSONG_IMAGES.npc("lheiro"),
        description:
          "Lheiro fica no cesto da gávea, no alto da taverna. Ele oferece o desejo Insetos à Deriva e, depois que Gamorga é avistada, libera a viagem até a Jangada dos Linheiros.",
      },
      {
        name: "Gri e Gammel",
        image: SILKSONG_IMAGES.npc("gri-e-gammel"),
        description:
          "Gri e Gammel são uma dupla de frequentadores da taverna. Gammel comanda um jogo de dados em que Hornet pode apostar Rosários.",
      },
      {
        name: "Tuosa",
        image: SILKSONG_IMAGES.npc("tuosa"),
        description:
          "Tuosa é uma frequentadora da taverna ligada à caçada de Abersham. Depois que a criatura é afugentada da Concha Salgada, conversar com ela libera a viagem até os Pilares.\n\nAo final da Grande Caçada, Hornet entrega a ela a Pluma de Gaivoso e recebe a recompensa.",
      },
    ],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "recife-baixocorte",
    name: "Recife Baixocorte",
    image: SILKSONG_IMAGES.area("recife-baixocorte"),
    access: "Avistado pela luneta das Ilhas Gêmeas; Barqueira (30 Rosários).",
    description: [
      "O Recife Baixocorte é um recife cheio de ninhos espinhosos, esporos de sal e criaturas protegidas por cascas. Seus caminhos estreitos exigem cuidado com os espinhos espalhados pelo terreno.",
      "No recife há quatro sinos que precisam ser tocados na ordem certa. A sequência é indicada por um enigma escrito em um livro encontrado na própria ilha. Ao tocar os quatro sinos corretamente, uma luneta escondida é revelada e aponta para o Forte dos Saqueadores.",
    ],
    bosses: [],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "os-pilares",
    name: "Os Pilares",
    image: SILKSONG_IMAGES.area("os-pilares"),
    access: "Liberado ao conversar na taverna da Concha Salgada, após avançar na história da expansão.",
    description: [
      "Os Pilares são enormes colunas de pedra que se erguem do mar. A ilha é um longo desafio de escalada, que leva até uma arena no topo das colunas.",
      "O destino é liberado ao conversar com Tuosa, na taverna da Concha Salgada, depois do primeiro confronto com Abersham. A ilha faz parte do desejo de Grande Caçada «Abersham, o Insaciável».",
    ],
    bosses: [
      {
        name: "Abersham, o Insaciável",
        image: SILKSONG_IMAGES.boss("abersham-o-insaciavel"),
        description:
          "No topo dos Pilares acontece o segundo e último confronto contra Abersham, o Insaciável, que fugiu da Concha Salgada.\n\nA luta faz parte do desejo de Grande Caçada «Abersham, o Insaciável». Ao vencê-la, Hornet obtém a Pluma de Gaivoso, que deve ser levada de volta à taverna.",
      },
    ],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "gamorga-amaldicoada-pela-tempestade",
    name: "Gamorga Amaldiçoada pela Tempestade",
    image: SILKSONG_IMAGES.area("gamorga-amaldicoada-pela-tempestade"),
    access: "Avistada pela luneta da Enseada Mariscada; exige o Globo do Relâmpago para atravessar a tempestade.",
    description: [
      "Gamorga é uma ilha cercada por uma tempestade permanente, com uma antiga instalação de pesquisa, laboratórios e uma arena inundada. Ela é avistada pela luneta da Enseada Mariscada, mas o barco só atravessa a tempestade com o Globo do Relâmpago.",
      "Gire as três rodas de energia para abrir a porta do laboratório; a Chave do Pesquisador, no laboratório superior, abre o inferior. Ao concluir a ilha, Hornet ganha um submarino para chegar às partes mais fundas do mar.",
    ],
    bosses: [
      {
        name: "Plasmalax",
        image: SILKSONG_IMAGES.boss("plasmalax"),
        description:
          "Plasmalax é a criatura que habita a arena inundada abaixo do laboratório de Gamorga, fruto das pesquisas realizadas na ilha.\n\nDerrotá-la libera o submarino, que permite a Hornet explorar as partes mais profundas do mar.",
      },
    ],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "jangada-dos-linheiros",
    name: "Jangada dos Linheiros",
    image: SILKSONG_IMAGES.area("jangada-dos-linheiros"),
    access: "Liberada por um personagem no alto da taverna da Concha Salgada, depois de avistar Gamorga.",
    description: [
      "A Jangada dos Linheiros é um pequeno posto flutuante em alto-mar. O local é basicamente uma sequência de combates, sem grandes trechos de exploração.",
      "Ao vencer os desafios, Hornet obtém o Globo do Relâmpago, item que permite ao barco atravessar a tempestade de Gamorga. Depois que o item é coletado, a jangada deixa de aparecer no mapa.",
    ],
    bosses: [],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "forte-dos-saqueadores",
    name: "Forte dos Saqueadores",
    image: SILKSONG_IMAGES.area("forte-dos-saqueadores"),
    access: "Avistado pela luneta escondida do Recife Baixocorte; Barqueira (60 Rosários).",
    description: [
      "O Forte dos Saqueadores é uma grande fortaleza pirata de vários andares, com trechos sob fogo de canhões, sequências de combate e argolas para a Garra-Linha. Tem dois bancos, e o mapa fica em um pano rasgado, depois da longa subida vertical.",
      "No alto, uma porta trancada com Chave Simples esconde a luneta que revela a Mansão Rompessal. O forte também guarda o Brasão da Marinheira e é de onde partem os passos finais da história.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Maego",
        image: SILKSONG_IMAGES.npc("maego"),
        description:
          "Maego fica no alto do Forte dos Saqueadores e conduz a história principal da expansão. Ele entrega o desejo ligado ao Mar da Mágoa e orienta Hornet nas etapas seguintes.\n\nÉ preciso voltar a falar com Maego para liberar as Profundezas Submersas e, depois de recuperar a Rumopedra, a viagem para a Rocha Incubadora.",
      },
    ],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "mansao-rompessal",
    name: "Mansão Rompessal",
    image: SILKSONG_IMAGES.area("mansao-rompessal"),
    access: "Avistada pela luneta do Forte dos Saqueadores (porta com Chave Simples); Barqueira (45 Rosários).",
    description: [
      "A Mansão Rompessal é a residência da família Zyke, isolada longe da Baía de Fiarlongo. A construção costeira tem um coreto, plataformas e uma passagem submersa.",
      "É na mansão que Hornet recebe o Linhador e libera a pesca de Insetos de Linha pelo mar, com recompensas para quem registra muitas espécies. Um quarto trancado no andar de cima guarda uma isca especial.",
    ],
    bosses: [],
    npcs: [
      {
        name: "Raspão Servissal",
        image: SILKSONG_IMAGES.npc("raspao-servissal"),
        description:
          "Raspão Servissal é o criado da mansão da família Zyke. Ele entrega a Hornet o Linhador e propõe o desejo «Ritual do Linheiro», com recompensas para quem registra muitas espécies de Insetos de Linha.",
      },
    ],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "profundezas-submersas",
    name: "Profundezas Submersas",
    image: SILKSONG_IMAGES.area("profundezas-submersas"),
    access: "De submarino, depois de avançar no desejo recebido no Forte dos Saqueadores.",
    description: [
      "As Profundezas Submersas são uma região no fundo do mar, com florestas de algas, fossas iluminadas por criaturas bioluminescentes, águas geladas, cachoeiras submarinas, águas-vivas gigantes e navios naufragados. A área tem três bancos.",
      "Hornet chega até aqui de submarino, em busca da Rumopedra, peça necessária para alcançar a última ilha. Uma piscina escondida na parte inferior esquerda guarda um segredo que só pode ser descoberto com a isca certa.",
    ],
    bosses: [
      {
        name: "Garrasco",
        image: SILKSONG_IMAGES.boss("garrasco"),
        description:
          "Garrasco é a criatura que guarda a Rumopedra no fim das Profundezas Submersas.\n\nÉ preciso derrotá-lo para recuperar a peça e levá-la de volta ao Forte dos Saqueadores.",
      },
      {
        name: "Plasmídia",
        image: SILKSONG_IMAGES.boss("plasmidia"),
        spoiler: "Chefe secreto: só revele se quiser descobrir o segredo das Profundezas.",
        description:
          "Plasmídia é um chefe secreto escondido em uma piscina na parte inferior esquerda das Profundezas Submersas. Para atraí-la, Hornet precisa da Isca de Sangue Vital, obtida na Mansão Rompessal.\n\nAo vencê-la, Hornet recebe a Pérola Profunda.",
      },
    ],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "dauntilus",
    actNotes: [
      {
        act: 2,
        label: "Fim da travessia",
        text: [
          "Ao destruir o motor, o Dauntilus começa a afundar e Hornet precisa fugir depressa, quebrando bloqueios, até a janela de vidro no fundo do navio. Ao quebrá-la, Hornet escapa enquanto o navio se choca contra a Rocha Incubadora.",
        ],
      },
    ],
    name: "Dauntilus",
    image: SILKSONG_IMAGES.area("dauntilus"),
    access: "No caminho para a Rocha Incubadora, depois de entregar a Rumopedra no Forte dos Saqueadores.",
    description: [
      "O Dauntilus é a nau capitânia do Capitão Sangrezul, o maior navio da frota que cerca a Rocha Incubadora. A caminho da última ilha, Hornet precisa saltar pelos navios da frota, sob fogo de canhoneiros, até invadir o Dauntilus.",
      "Logo na entrada, à direita, há um banco. Seguindo para a esquerda e para baixo, salte os jatos de vapor até a sala do pirata azul: o Mapa do Dauntilus fica no painel com desenhos, na plataforma acima. O objetivo é a sala de máquinas, mais à esquerda.",
    ],
    bosses: [],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
  {
    id: "rocha-incubadora",
    name: "Rocha Incubadora",
    image: SILKSONG_IMAGES.area("rocha-incubadora"),
    access: "Liberada ao entregar a Rumopedra no Forte dos Saqueadores; chega-se a ela atravessando o Dauntilus.",
    description: [
      "A Rocha Incubadora é a última ilha do Marabaixo, cercada pela frota pirata do Capitão Sangrezul. Para alcançá-la, Hornet precisa atravessar o Dauntilus, a nau capitânia da frota.",
      "A viagem é um ponto sem volta: depois de partir, não é possível retornar até concluir o confronto no topo da ilha. Prepare as ferramentas e o Brasão antes de embarcar.",
    ],
    bosses: [
      {
        name: "Capitão Sangrezul",
        image: SILKSONG_IMAGES.boss("capitao-sangrezul"),
        spoiler: "Chefe final da expansão: só leia quando chegar à Rocha Incubadora.",
        description:
          "Na Rocha Incubadora, Hornet enfrenta o Capitão Sangrezul pela segunda e última vez, no confronto final da expansão.\n\nVencer o capitão fortalece o Brasão da Marinheira.",
      },
    ],
    npcs: [],
    island: true,
    parent: "baia-de-fiarlongo",
  },
];


/**
 * Liga cada área ao nome local do arquivo PNG do mapa.
 * As imagens ficam em public/imagens/silksong/mapas/.
 *
 * A Bruma e Memória Vermelha foram deixadas sem mapa próprio.
 * Subáreas sem mapa individual reutilizam o mapa da região correspondente.
 */
const AREA_MAP_FILES: Record<string, string> = {
  "gruta-musgosa": "gruta-musgosa-mapa",
  "vale-dos-ossos": "vale-dos-ossos-mapa",
  "medula": "medula-mapa",
  "trilha-de-skarr": "trilha-de-skarr-mapa",
  "docas-profundas": "docas-profundas-mapa",
  "campos-longinquos": "campos-longinquos-mapa",
  "pantano-cinzento": "pantano-cinzento-mapa",
  "campanula": "campanula-mapa",
  "cascomadeira": "cascomadeira-mapa",
  "degraus-devastados": "degraus-devastados-mapa",
  "covil-dos-vermes": "covil-dos-vermes-mapa",
  "caminho-dos-pecadores": "caminho-dos-pecadores-mapa",
  "bilebrejo": "bilebrejo-mapa",
  "areias-de-karak": "areias-de-karak-mapa",
  "grande-portao": "grande-portao-mapa",
  "saloes-harmonicos": "saloes-harmonicos-mapa",
  "claustroforjas": "claustroforjas-mapa",
  "camaras-sussurrantes": "camaras-sussurrantes-mapa",
  "ala-branca": "ala-branca-mapa",
  "saloes-supremos": "saloes-supremos-mapa",
  "memorium": "memorium-mapa",
  "mecanismo-vital": "mecanismo-vital-mapa",
  "o-rochedo": "o-rochedo-mapa",
  "monte-fay": "monte-plumidio-mapa",
  "canais-pestilentos": "canais-pestilentos-mapa",
  "bosque-dos-lumes": "bosque-dos-lumes-mapa",
  "o-berco": "o-berco-mapa",
  "o-abismo": "o-abismo-mapa",
  "verdania": "verdania-mapa",
  "necrosseo": "necrosseo-mapa",
  "ninho-de-tecela-atla": "ninho-de-tecela-atla-mapa",
  "ninho-de-tecela-cindril": "ninho-de-tecela-cindril-mapa",
  "ninho-de-tecela-karn": "ninho-de-tecela-karn-mapa",
  "ninho-de-tecela-murglin": "ninho-de-tecela-murglin-mapa",
  "ninho-de-tecela-absolom": "ninho-de-tecela-absolom-mapa",
  "cantoclave": "cantoclave-mapa",
  "orgao-exaustor": "orgao-exaustor-mapa",
  "voltninho": "veio-brilhoso-mapa",
  "torre-de-corais": "torre-de-corais-mapa",
  "aldeia-distante": "aldeia-distante-mapa",

  // Expansão Mar da Mágoa (Sea of Sorrow) — Baía de Fiarlongo e ilhas
  "baia-de-fiarlongo": "baia-de-fiarlongo-mapa",
  "ilhas-gemeas": "ilhas-gemeas-mapa",
  "enseada-mariscada": "enseada-mariscada-mapa",
  "a-concha-salgada": "a-concha-salgada-mapa",
  "recife-baixocorte": "recife-baixocorte-mapa",
  "os-pilares": "os-pilares-mapa",
  "gamorga-amaldicoada-pela-tempestade": "gamorga-amaldicoada-pela-tempestade-mapa",
  "forte-dos-saqueadores": "forte-dos-saqueadores-mapa",
  "mansao-rompessal": "mansao-rompessal-mapa",
  "profundezas-submersas": "profundezas-submersas-mapa",
  "dauntilus": "dauntilus-mapa",
};

export const SILKSONG_AREAS: AreaWithImages[] = SILKSONG_AREAS_BASE.map((area) => {
  const mapFile = AREA_MAP_FILES[area.id];
  const items = SILKSONG_ITEMS[area.id];
  const wishes = SILKSONG_WISHES[area.id];
  const abilities = SILKSONG_ABILITIES[area.id];
  const crests = SILKSONG_CRESTS[area.id];

  return {
    ...area,
    ...(mapFile ? { map: SILKSONG_IMAGES.map(mapFile) } : {}),
    ...(items ? { items } : {}),
    ...(wishes ? { wishes } : {}),
    ...(abilities ? { abilities } : {}),
    ...(crests ? { crests } : {}),
  };
});

export default SILKSONG_AREAS;
