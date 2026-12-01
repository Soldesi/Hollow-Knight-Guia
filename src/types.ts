// src/types.ts
export type Act = 1 | 2 | 3;

export type NPC = {
  name: string;
  description?: string | string[];
  image?: string;
  act?: Act; // opcional: força o ato (1, 2 ou 3) na aba do modal
};

export type Boss = {
  name: string;
  description?: string | string[];
  image?: string;
  act?: Act;
};

export type Item = {
  id: string;
  title: string;                    // título/descrição curta
  image?: string;                   // url opcional da imagem do item
  description?: string | string[];  // descrição curta ou array de parágrafos
  act?: Act;
};

export type Ability = {
  id?: string;
  name: string;
  description?: string | string[];
  image?: string;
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
  abilities?: Ability[];   // novas habilidades / magias da área
  secondary?: boolean;
  parent?: string;
};
