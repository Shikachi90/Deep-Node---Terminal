import figures from 'figures';

export const locationTypes = {
  forest: {
    symbol: figures.triangleUp,
    id: "forest",
    name: "Floresta",
    descriptions: ["O ar aqui é mais denso — esporos brilham fracamente no escuro.", "Vegetação estranha cobre as rochas, pulsando devagar."],
    actions: [
      { name: "Coletar Recursos", value: "collect", description: "Você coleta os recursos que encontrar pela floresta" },
      { name: "Investigar", value: "investigate", description: "Você irá procurar mais profundamente coisas na floresta.", loot: [1, 2, 3] },
      { name: "Olhar Inventario", value: "inventory", description: "Você olha o inventário para ver os itens que você tem." },
      { name: "Voltar", value: "exit", description: "Você sai da floresta e vai para o mapa.", loot: [1, 2, 3] },
      { name: "Teste", value: "test", description: "Você sai da floresta e vai para o mapa.", loot: [1, 2, 3] },
    ]
  },
  vein: {
    symbol: figures.nodejs,
    id: "vein",
    name: "Veio de Minérios",
    loot: [
      6, 5, 7
    ]
  },
  wreck: {
    symbol: figures.lozengeOutline,
    id: "wreck",
    name: "Nave Destruída",
    loot: [
      11, 12, 13
    ]
  },
}
