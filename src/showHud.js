import inquirer from 'inquirer';

import { showMap } from './world/showMap.js';
import { itemList } from '../variables/itemList.js';
import { life, oxygen, lifeMax, oxygenMax, inventory } from '../variables/global.js';
import { locationTypes } from '../variables/locationTypes.js';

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
  const msg = `\n Vida: ${life}/${lifeMax} - Oxigênio: ${oxygen}/${oxygenMax}`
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
    itemMsg.push({ name: `> [ ${item} ]: ${inventory[item]}\n`, value: item, description: `> [ Descrição: ]: ${itemList[item]?.description}\n` });
  }
  itemMsg.push({ name: "Voltar", value: "exit", description: "Voltar ao mapa." });

  console.log(centerBlock(title));
  const inventoryAction = await inquirer.prompt([
    {
      type: 'select',
      name: 'action',
      message: '\n',
      choices: itemMsg,
    },
  ]);

  if (inventoryAction.action === 'exit') {
    return
  }
}

import stringWidth from 'string-width';

function centerLine(line, terminalWidth) {
  const padding = Math.max(0, Math.floor((terminalWidth - stringWidth(line)) / 2));
  return ' '.repeat(padding) + line;
}

function centerBlock(text) {
  const width = process.stdout.columns || 80;
  return text
    .split('\n')
    .map(line => centerLine(line, width))
    .join('\n');
}
