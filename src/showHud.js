import inquirer from "inquirer";

import { showMap } from "./world/showMap.js";
import { itemList } from "../variables/itemList.js";
import {
  life,
  oxygen,
  lifeMax,
  oxygenMax,
  inventory,
} from "../variables/global.js";
import { locationTypes } from "../variables/locationTypes.js";
import Table from 'cli-table3';

import { theme } from "../variables/theme.js";
import stringWidth from "string-width";

export async function showHud(type, world) {
  console.clear();

  if (type === "map") {
    showInfosPlayer();

    const map = showMap(world);
    console.log(centerBlock(map));
  } else if (type === "ship") {
  } else if (type === "local") {
    showInfosPlayer();
  } else if (type === "inventory") {
    showInfosPlayer();
    await showInventory();
  }
}

function showInfosPlayer() {
  const msg = `\n ${theme.info("Vida")}: ${theme.quantity(life)}/${theme.quantity(lifeMax)} - ${theme.info("Oxigênio")}: ${theme.quantity(oxygen)}/${theme.quantity(oxygenMax)}`;
  console.log(centerBlock(msg));
}
async function showInventory() {
  const title = `\n\n Inventário \n`;
  let itemMsg = [];
  //   actions: [
  //   { name: "Coletar Recursos", value: "collect", description: "Você coleta os recursos que encontrar pela floresta" },
  //   { name: "Investigar", value: "investigate", description: "Você irá procurar mais profundamente coisas na floresta.", loot: [1, 2, 3] },
  //   { name: "Olhar Inventario", value: "inventory", description: "Você olha o inventário para ver os itens que você tem." },
  //   { name: "Voltar", value: "exit", description: "Você sai da floresta e vai para o mapa.", loot: [1, 2, 3] },
  // ]

  for (const item in inventory) {
    itemMsg.push({
      name: `> [ ${theme.resourceName(item)} ]: ${theme.quantity(inventory[item])}\n`,
      value: item,
      description: `> [ Descrição ]: ${theme.rare(itemList[item]?.description)}\n`,
    });
  }

  itemMsg.push({
    name: `  ${theme.danger("<-  Voltar")}\n`,
    value: "exit",
    description: "Voltar ao mapa.",
  });

  console.log(centerBlock(title));

  const inventoryAction = await inquirer.prompt([
    {
      type: "select",
      name: "action",
      message: "\n",
      choices: itemMsg,
      pageSize: 20,
    },
  ]);

  if (inventoryAction.action === "exit") {
    return;
  }
}
export function showShipInventory() {
  console.clear();
  const itemTable = new Table({ head: ['Recurso', 'Quantidade'] })
  const upgTable = new Table({ head:  ['Upgrade', 'Nível', 'Progresso']})

  itemTable.push(
      ['Madeira', '42'],
      ['Cristal', '3'],
      ['Sucata Tec.', '8'],
  );
  upgTable.push(
      ['Os', '2/5', '[█ █ █ ░ ░]']
  )

  console.log(centerBlock(`Inventario da nave`))
  console.log(centerBlock(itemTable.toString()));
  console.log(centerBlock(`Upgrades`))
  console.log(centerBlock(upgTable.toString()));

}

export function centerBlock(text) {
  function centerLine(line, terminalWidth) {
    const padding = Math.max(
        0,
        Math.floor((terminalWidth - stringWidth(line)) / 2),
    );
    return " ".repeat(padding) + line;
  }
  const width = process.stdout.columns || 80;
  return text
    .split("\n")
    .map((line) => centerLine(line, width))
    .join("\n");
}
