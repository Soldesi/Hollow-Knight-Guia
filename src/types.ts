// src/types.ts
export type Act = 1 | 2 | 3;

export type NPC = {
  name: string;
  description?: string | string[];
  image?: string;
  images?: string[]; // várias imagens (ex.: Estátuas Mecânicas); substitui `image`
  act?: Act; // opcional: força o ato (1, 2 ou 3) na aba do modal
};

export type Boss = {
  name: string;
  description?: string | string[];
  image?: string;
  act?: Act;
  /** Se informado, o card fica escondido atrás de um aviso de spoiler (o texto explica o motivo). */
  spoiler?: string;
};

export type Item = {
  id: string;
  title: string;                    // título/descrição curta
  image?: string;                   // url opcional da imagem do item
  images?: string[];                // várias imagens (ex.: item com 2 formatos); substitui `image`
  description?: string | string[];  // descrição curta ou array de parágrafos
  act?: Act;
};

export type WishCategory =
  | "principal"
  | "auxilio"
  | "coleta"
  | "cacada"
  | "grande-cacada"
  | "doacao"
  | "entrega"
  | "aprendizado"
  | "testemunha"
  | "ritual"
  | "aco";

/** Um dos itens pedidos por um desejo com vários componentes. */
export type WishItem = {
  name: string;
  image: string;
};

/** Desejo (missão secundária) do Silksong. */
export type Wish = {
  id: string;
  title: string;
  category: WishCategory;
  act: Act;                         // ato em que o desejo pode ser aceito
  giver?: string;                   // quem pede / onde é aceito
  image?: string;                   // opcional: substitui o ícone da categoria
  noIcon?: boolean;                 // opcional: não mostra imagem à esquerda do texto
  itemImage?: string;               // opcional: imagem do item pedido, mostrada à direita do texto
  itemName?: string;                // opcional: nome do item (legenda e texto alternativo da imagem)
  items?: WishItem[];               // opcional: vários itens pedidos (miniaturas pequenas); substitui itemImage
  description?: string | string[];
  reward?: string;
  /** Se informado, o card fica escondido atrás de um aviso de spoiler. */
  spoiler?: string;
};

export type Ability = {
  id?: string;
  name: string;
  description?: string | string[];
  image?: string;
  act?: Act; // Silksong: se for posterior ao ato da área, o card fica escondido por spoiler
};

export type Area = {
  id: string;
  name: string;
  image?: string;
  map?: string;
  mapItens?: string;
  description?: string | string[];
  bosses?: Boss[];
  npcs?: NPC[];
  items?: Item[];
  wishes?: Wish[];         // desejos (missões) aceitos na área — Silksong
  abilities?: Ability[];   // novas habilidades / magias da área
  crests?: Ability[];      // brasões obtidos na área — Silksong
  secondary?: boolean;
  /** Ilha da Baía de Fiarlongo (expansão Sea of Sorrow): aparece no modal "Ilhas" da área `parent`. */
  island?: boolean;
  /** Texto curto de como chegar ao local (mostrado no card do modal de Ilhas). */
  access?: string;
  parent?: string;
};
