
// Catálogo global de recursos
export const itemList = {
  wood:      { name: 'Madeira',   description: 'Galhos resistentes, bons pra estrutura.' },
  fruits:    { name: 'Frutas',    description: 'Alimento fresco, meio perecível.' },
  leafs:     { name: 'Folhas',    description: 'Abundantes, uso variado.' },
  mushrooms: { name: 'Cogumelos', description: 'Raros, propriedades desconhecidas.' },
};

// Loot table por TIPO de local (não por instância — isso é a "receita")
export const loots = {
  empty: [
    { id: 'leafs',     min: 20, max: 80, minPerCollect: 2,  maxPerCollect: 8, rarity: 95  },
    { id: 'fruits',    min: 10,  max: 70, minPerCollect: 2,  maxPerCollect: 6,  rarity: 40 },
  ],
  forest: [
    { id: 'leafs',     min: 200, max: 450, minPerCollect: 5,  maxPerCollect: 15, rarity: 95  },
    { id: 'wood',      min: 30,  max: 60,  minPerCollect: 2,  maxPerCollect: 6,  rarity: 70 },
    { id: 'fruits',    min: 80,  max: 160, minPerCollect: 3,  maxPerCollect: 8,  rarity: 40 },
    { id: 'mushrooms', min: 5,   max: 20,  minPerCollect: 1,  maxPerCollect: 2,  rarity: 15 },
  ],
};
