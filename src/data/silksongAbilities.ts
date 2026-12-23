// src/data/silksongAbilities.ts
// Habilidades de Silksong (Artes Ancestrais, Habilidades de Seda e outras técnicas)
// e Brasões, organizados pela área em que são obtidos.
//
// Regras deste arquivo:
//  - Cada entrada fica na área em que é obtida ou desbloqueada.
//  - Primeiro parágrafo: efeito. Segundo: como conseguir.
//  - `act`: ato em que pode ser obtida. Se for posterior ao ato da área, o card aparece
//    borrado e o modal pede confirmação de spoiler antes de mostrar.
//
// Imagens:
//  - public/imagens/silksong/habilidades/<id>.png
//  - public/imagens/silksong/brasoes/<id>.png
// Os nomes dos arquivos seguem os IDs abaixo. Como as imagens ainda não foram adicionadas,
// os IDs foram padronizados com os nomes PT-BR.
//
// Nomenclatura conferida com a tabela de traduções da Hollow Knight Wiki e referências PT-BR
// da comunidade. Os nomes dos golpes e habilidades foram ajustados para os rótulos usados
// na localização brasileira; descrições e instruções foram redigidas para o guia.
import type { Ability } from "../types";

const abilityImage = (id: string) =>
  `${import.meta.env.BASE_URL}imagens/silksong/habilidades/${id}.png`;
const crestImage = (id: string) =>
  `${import.meta.env.BASE_URL}imagens/silksong/brasoes/${id}.png`;

const habilidade = (
  id: string,
  name: string,
  act: Ability["act"],
  description: string[],
): Ability => ({
  id,
  name,
  act,
  image: abilityImage(id),
  description,
});

const brasao = (
  id: string,
  name: string,
  act: Ability["act"],
  description: string[],
): Ability => ({
  id,
  name,
  act,
  image: crestImage(id),
  description,
});

/* ======================= HABILIDADES ======================= */
export const SILKSONG_ABILITIES: Record<string, Ability[]> = {
  "vale-dos-ossos": [
    habilidade("lanca-de-seda", "Lança de Seda", 1, [
      "Habilidade de Seda: arremessa a agulha em linha reta, perfurando os inimigos que estiverem no caminho. Consome Seda.",
      "É a primeira Habilidade de Seda da jornada e serve para cortar as teias que bloqueiam alguns caminhos. Também é útil contra inimigos distantes. É equipada em um encaixe branco do brasão.",
    ]),
  ],

  "docas-profundas": [
    habilidade("passo-veloz", "Passo Veloz", 1, [
      "Permite correr em velocidade muito maior que a normal, alcançar inimigos e atravessar vãos mais longos.",
    ]),
  ],

  cascomadeira: [
    habilidade("garra-aderente", "Garra Aderente", 1, [
      "Permite se prender às paredes e saltar entre elas para escalar superfícies verticais. Encoste em uma parede durante o pulo para se agarrar e pule de novo para subir.",
      "É uma das habilidades mais importantes do começo da jornada: abre muitas passagens altas e é necessária para chegar à arena da Viúva, em Campânula.",
      "Obtida no santuário das Tecelãs em Cascomadeira, depois da área de combate da Irmã Lasca.",
    ]),
  ],

  campanula: [
    habilidade("agulino", "Agulino", 1, [
      "Permite tocar melodias antigas com a agulha, abrir Portas das Tecelãs e revelar segredos. Algumas melodias consomem Seda, que é recuperada ao acertar inimigos.",
      "Tocado diante de certos personagens e objetos, revela memórias e falas escondidas. Também abre a porta do Ninho de Tecelã Atla, no extremo leste da Gruta Musgosa.",
      "Recompensa por derrotar a Viúva, em Campânula. É necessário ter a Garra Aderente para alcançar a arena.",
    ]),
  ],

  "campos-longinquos": [
    habilidade("manto-do-errante", "Manto do Errante", 1, [
      "Permite planar no ar e subir pelas correntes de vento. Segure o botão de pulo durante a queda para planar.",
      "Torna possível atravessar vãos longos e áreas com correntes de ar, como os Campos Longínquos, e é exigido para alcançar vários coletáveis.",
      "Recompensa do desejo Espinhos Flexíveis, da Costureira. Reúna 25 Núcleos de Espinho derrotando Hokers nos Campos Longínquos e entregue-os a ela.",
    ]),
  ],

  "degraus-devastados": [
    habilidade("ataque-de-foco", "Ataque de Foco", 1, [
      "Carrega a agulha com energia; solte o botão de ataque depois de carregar para desferir um golpe poderoso.",
      "Hornet fica parada enquanto carrega, então use quando o inimigo abrir uma brecha.",
      "Ensinado pela Alfinistra, em sua casa no extremo oeste dos Degraus Devastados.",
    ]),
  ],

  "pantano-cinzento": [
    habilidade("turbilhao-de-fios", "Turbilhão de Fios", 1, [
      "Habilidade de Seda: cria um turbilhão de fios ao redor de Hornet, atingindo os inimigos próximos. É possível prolongar o ataque com ativações repetidas. Consome Seda.",
      "Obtida em uma efígie das Tecelãs ao norte do Lago dos Corbos, no Pântano Cinzento. Suba pelo caminho de balões e correntes e vença o grupo de inimigos que protege o acesso.",
    ]),
  ],

  "orgao-exaustor": [
    habilidade("ponto-cruz", "Ponto Cruz", 1, [
      "Habilidade de Seda: assume uma postura defensiva; ao bloquear um golpe, Hornet desvia o ataque e contra-ataca imediatamente com uma sequência de cortes. Consome Seda.",
      "Funciona melhor contra chefes de ataques previsíveis: use no instante em que o golpe vai acertar. É equipada em um encaixe branco do brasão.",
      "Recompensa por derrotar Fantasma, no Órgão Exaustor.",
    ]),
  ],

  "ninho-de-tecela-karn": [
    habilidade("dardo-afiado", "Dardo Afiado", 2, [
      "Habilidade de Seda: impulsiona Hornet para a frente em um avanço rápido que perfura os inimigos no caminho. Consome Seda.",
      "Obtido na efígie das Tecelãs do Ninho de Tecelã Karn, no Covil dos Vermes. Toque o Agulino na porta para entrar; a Garra de Seda facilita alcançar a efígie, mas o Manto do Errante e o Passo Veloz também permitem chegar até ela.",
    ]),
  ],

  claustroforjas: [
    habilidade("garra-de-seda", "Garra de Seda", 2, [
      "Arremessa a agulha como um arpão e puxa Hornet em direção ao ponto atingido. Também pode prender-se a certos anéis e atingir inimigos. Consome Seda, mas acertar um inimigo recupera o fio gasto.",
      "Obtida no santuário das Tecelãs do Caldeirão, nas Claustroforjas. Acesse a região pela Ventrica, acione a alavanca da ponte, passe por baixo dela, escale a passagem estreita com a Garra Aderente e atravesse a lava usando as plataformas.",
    ]),
  ],

  "o-rochedo": [
    habilidade("furia-de-runas", "Fúria de Runas", 2, [
      "Habilidade de Seda: libera runas explosivas ao redor de Hornet, que se espalham e atingem os inimigos próximos. Consome Seda.",
      "É ótima quando Hornet está cercada por vários inimigos. Como toda Habilidade de Seda, é equipada em um encaixe branco do brasão, em um banco; com o Brasão do Xamã, causa mais dano.",
      "Recompensa por derrotar a Primeira Pecadora, no Rochedo.",
    ]),
  ],

  "monte-fay": [
    habilidade("manto-de-plumidio", "Manto de Plumídio", 2, [
      "Permite executar um segundo salto no ar e protege Hornet do frio intenso do Monte Plumídio. É permanente e não precisa ser equipado.",
      "Abre caminho para muitas plataformas altas e para áreas como o Bosque dos Lumes.",
      "Obtido no cume do Monte Plumídio: toque o Agulino no dispositivo de afinação e Plumídio concede o manto. A escalada exige a Garra de Seda, a Garra Aderente e o Passo Veloz.",
    ]),
  ],

  "ninho-de-tecela-atla": [
    habilidade("silfonia", "Silfonia", 2, [
      "A Seda de Hornet é regenerada automaticamente quando ela descansa em um banco.",
      "Assim, toda luta começa com a Seda cheia, pronta para usar o Vincular ou uma Habilidade de Seda logo no início, o que ajuda muito contra chefes.",
      "Eva concede a habilidade no Ninho de Tecelã Atla. Desbloqueie vários encaixes dos brasões usando Medalhões Memoriais e faça o Vincular diante dela.",
    ]),
  ],

  "saloes-harmonicos": [
    habilidade("chamado-dos-bestiotes", "Chamado dos Bestiotes", 3, [
      "Toca a melodia da Besta dos Sinos e convoca os Bestiotes, que levam Hornet de volta à última estação da Via Campanária que ela visitou.",
      "No Ato 3, derrote a Devoradora de Sinos em uma Via Campanária. Depois, encontre a Besta dos Sinos em uma estação para aprender o chamado.",
    ]),
  ],

  "capela-arruinada": [
    habilidade("elegia-das-profundezas", "Elegia das Profundezas", 3, [
      "Melodia do Agulino que traz à tona memórias esquecidas de Fiarlongo e permite revelar segredos ligados ao passado do reino. Para tocá-la, mantenha o direcional para baixo enquanto usa o Agulino.",
      "Ensinada pelos Xamãs Caracóis na Capela Arruinada, no Ato 3, depois que Hornet escapa do Abismo durante o desejo Caçadora de Feitiços.",
    ]),
  ],

  "ninho-de-tecela-absolom": [
    habilidade("impulso-de-seda", "Impulso de Seda", 3, [
      "Arremessa a agulha para cima e impulsiona Hornet a grandes alturas. Consome Seda.",
      "Além de ser a saída do Abismo, abre passagens altas por todo Fiarlongo no Ato 3, como o caminho até o topo do Berço e a passagem escondida do Brasão do Xamã.",
      "Obtido na antiga efígie do Ninho de Tecelã Absolom, na área secreta do Abismo.",
    ]),
  ],

  "o-berco": [
    habilidade("ferroes-palidos", "Ferrões Pálidos", 3, [
      "Habilidade de Seda: cria três ferrões de seda que procuram os inimigos próximos e os atingem. Consome 4 fios de Seda; o custo cai para 3 com o Ovo de Pulgália enquanto Hornet está com a vida cheia.",
      "No topo do Berço, depois de derrotar a Grande Mãe Seda. Use o Impulso de Seda para alcançar o local e faça o Vincular no braço decepado dela.",
    ]),
  ],
};

/* ======================= BRASÕES ======================= */
export const SILKSONG_CRESTS: Record<string, Ability[]> = {

  "trilha-de-skarr": [
    brasao("brasao-da-besta", "Brasão da Besta", 1, [
      "Golpes de garras selvagens. Ao usar Vincular, Hornet entra em fúria: ataques mais rápidos, fortes e de maior alcance, e cada acerto recupera uma Máscara.",
      "Encaixes: 1 branco e 2 vermelhos (máximo: + 2 amarelos).",
      "Na Capela da Besta, na Trilha de Skarr, ao derrotar a Besta-alada Selvagem.",
    ]),
  ],

  "pantano-cinzento": [
    brasao("brasao-do-ceifador", "Brasão do Ceifador", 1, [
      "Golpes pesados e amplos, em arco. Depois do Vincular, os ataques corpo a corpo soltam fragmentos de Seda por um tempo.",
      "Encaixes: 1 branco, 1 vermelho, 1 azul e 1 amarelo (máximo: 1 branco e 2 de cada outra cor).",
      "Na Capela do Ceifador, no extremo oeste do Pântano Cinzento: vença as ondas de inimigos e o percurso de plataformas.",
    ]),

    brasao("brasao-da-bruxa", "Brasão da Bruxa", 2, [
      "Golpes longos, como chicotadas. Ao usar Vincular, raízes atingem os inimigos próximos e cada acerto recupera uma Máscara.",
      "Encaixes: 1 branco, 1 vermelho e 1 azul (máximo: 2 vermelhos e 3 azuis).",
      "Recompensa de Yarnaby no desejo «Operação Infestação», depois do «Rito do Renascimento», de Grisradix.",
    ]),
  ],

  "capela-da-bruxa": [
    brasao("brasao-amaldicoado", "Brasão Amaldiçoado", 2, [
      "Brasão imposto pela Flor Retorcida: enquanto estiver com ele, Hornet não pode usar ferramentas nem Habilidades de Seda.",
      "Recebido na Capela da Bruxa, ao concluir o desejo «Rito do Renascimento», de Grisradix. Yarnaby remove a maldição no desejo «Operação Infestação», e o brasão vira o Brasão da Bruxa.",
    ]),
  ],

  necrosseo: [
    brasao("brasao-do-viajante", "Brasão do Viajante", 1, [
      "Ataques rápidos, curtos e precisos, com pequena chance de dano crítico triplo.",
      "Encaixes: 1 branco, 1 vermelho e 2 amarelos (máximo: + 2 azuis e 1 amarelo).",
      "Na Capela do Viajante, no Necrósseo. Abra com a Chave Simples ou chegue por cima com a Garra Aderente e vença o desafio.",
    ]),
  ],

  "ninho-de-tecela-atla": [
    brasao("brasao-vestigial", "Brasão Vestigial", 1, [
      "Encaixes extras de ferramenta que valem para qualquer brasão: 1 amarelo e, na melhoria, 1 azul.",
      "Funciona como um complemento fixo: os encaixes ficam disponíveis seja qual for o brasão equipado, sem ocupar espaço dele.",
      "Dado por Eva ao desbloquear 12 encaixes nos outros brasões; com 20, ela libera o azul. Os encaixes do Brasão do Caçador não contam.",
    ]),

    brasao("brasao-do-cacador", "Brasão do Caçador", 1, [
      "Eva aprimora o brasão inicial para acumular Foco ao acertar inimigos em sequência, aumentando o dano da agulha. Sofrer dano ou descansar zera o Foco.",
      "A primeira melhoria vem no primeiro encontro com Eva (exige o Agulino); a evolução final, ao desbloquear 27 encaixes nos outros brasões.",
    ]),
  ],

  claustroforjas: [
    brasao("brasao-do-arquiteto", "Brasão do Arquiteto", 2, [
      "Golpes giratórios que perfuram e acertam várias vezes. Gasta Seda e Fragmentos de Casca para refazer ferramentas. Sem encaixes de Habilidade de Seda.",
      "Encaixes: 3 vermelhos (máximo: + 2 azuis e 2 amarelos).",
      "Compre a Chave do Arquiteto com o Décimo Segundo Arquiteto (110 Rosários, depois de reunir 25 ferramentas) e use-a no portão acima da oficina.",
    ]),
  ],

  "capela-arruinada": [
    brasao("brasao-do-xama", "Brasão do Xamã", 3, [
      "Os golpes viram ondas de energia à distância, e as Habilidades de Seda causam 40% a mais de dano. Ideal para jogar focado em habilidades.",
      "Encaixes: 3 brancos (máximo: + 2 azuis).",
      "No Ato 3, com o Impulso de Seda: na cabana dos Xamãs Caracóis, suba à passagem escondida acima da sala do conselho e quebre as paredes.",
    ]),
  ],

  // Mar da Mágoa
  "forte-dos-saqueadores": [
    brasao("brasao-da-marinheira", "Brasão da Marinheira", 2, [
      "Permite perfurar os inimigos e fazer cortes extras ao se soltar deles. O Vincular faz três curas rápidas de uma Máscara cada; na versão evoluída, cada cura também dá uma carga que fortalece um corte.",
      "Faça o Vincular no corpo encontrado no topo do Forte dos Saqueadores. Para evoluí-lo, derrote o Capitão Sangrezul na Rocha Incubadora e faça o Vincular nele depois da batalha.",
    ]),
  ],
  "rocha-incubadora": [
    brasao("brasao-da-marinheira-evoluido", "Brasão da Marinheira Evoluído", 2, [
      "Versão evoluída do Brasão da Marinheira: mantém a perfuração e os cortes extras ao se soltar dos inimigos, e cada uma das três curas rápidas do Vincular também dá uma carga que fortalece um corte.",
      "Derrote o Capitão Sangrezul no topo da Rocha Incubadora e faça o Vincular nele depois da batalha.",
    ]),
  ],

};
