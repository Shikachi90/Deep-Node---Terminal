import inquirer from "inquirer";
import { randomInt, addItemInv } from "../../variables/global.js";
import { showHud } from "../showHud.js";

import { somarLoot } from "./createWorld.js";

import { theme } from "../../variables/theme.js";

import { locationTypes } from "../../variables/locationTypes.js";

import { loots } from "../../variables/itemList.js";
import { navegateWorld } from "./navegateWorld.js";

export async function enterLocal(world, selectedLocation, msg) {
  showHud("local");
  console.log(msg ?? "");
  // console.log(selectedLocation.initialTotalLoot);
  // console.log(selectedLocation);

  const locationType = locationTypes[selectedLocation.name];

  const resourcesLeft = somarStatusLocal(selectedLocation);

  if (selectedLocation.depleted) {
    for (const action of locationType.actions) {
      if (action.value === "collect") {
        action.name = "Local vazio!";
        action.value = "empty";
        action.description = "Você já explorou esse local completamente!";
      }
    }
  }

  const question01 = await inquirer.prompt([
    {
      type: "select",
      name: "action",
      message: `Oque você deseja fazer? ( Nesse local, ainda tem ${theme.success(resourcesLeft + "%")} de recursos disponíveis)\n`,
      choices: locationType.actions,
    },
  ]);

  if (question01.action === "exit") {
    navegateWorld(world);
  } else if (question01.action === "collect") {
    selectedLocation.initialTotalLoot = somarLoot(
      loots[selectedLocation.name],
      selectedLocation.resources,
    );

    let stockRes = await collect(
      selectedLocation,
      loots[selectedLocation.name],
    );
    enterLocal(world, selectedLocation, stockRes);
  } else if (question01.action === "inventory") {
    await showHud("inventory");

    enterLocal(world, selectedLocation);
  } else if (question01.action === "empty") {
    const result = await Msg(selectedLocation.name, 0, "empty");
    enterLocal(world, selectedLocation, result);
  }
}

async function collect(location, lootTable) {
  let stock = {};
  const rolls = randomInt(1, 4);

  for (let i = 0; i < rolls; i++) {
    const choose = weightedPick(lootTable, location);
    // console.log(`\n\n   > : Choose: ${JSON.stringify(choose)} \n`);
    if (!choose) {
      break;
    }
    const much = randomInt(choose.minPerCollect, choose.maxPerCollect);

    if (location.resources[choose.id] < much) {
      stock[choose.id] =
        (stock[choose.id] || 0) + location.resources[choose.id];
      delete location.resources[choose.id];
      addItemInv(choose.id, location.resources[choose.id]);
    } else {
      stock[choose.id] = (stock[choose.id] || 0) + much;
      location.resources[choose.id] -= much;
      addItemInv(choose.id, much);
    }
  }

  function weightedPick(table, location) {
    let totalWeight = randomInt(0, location.initialTotalLoot);

    for (let i = 0; i < table.length; i++) {
      if (location.resources[table[i].id] > 0) {
        totalWeight -= table[i].rarity;

        if (totalWeight <= 0) {
          return table[i];
        }
      } else {
        continue;
      }
    }
    return null;
  }

  return await Msg(location.name, stock, "collect");
}

function somarStatusLocal(res) {
  let new_total = 0;
  for (const key in res.resources) {
    new_total += res.resources[key];
  }
  let percentual = Math.round((new_total / res.initialTotal) * 100);

  if (percentual <= 5) {
    percentual = 0;
    res.resources = {};
    res.depleted = true;
  }

  return percentual;
}

async function Msg(biome, itens, type) {
  let msgs = [];
  let msg = ``;
  if (type === "collect") {
    if (biome === "forest") {
      msgs.push(`Explorando você encontrou:`);
      msgs.push(
        `Dando uma olhada na ${theme.info("floresta")} profunda, você acha:`,
      );
      msgs.push(`Você encontrou:`);

      msg = msgs[Math.floor(Math.random() * msgs.length)];
      msg = `\n >--   ${msg}`;

      for (const item in itens) {
        msg += `\n    + ${theme.quantity(itens[item])} "${theme.resourceName(item)}"`;
      }
    }
  } else if (type === "empty") {
    msg = `\n >--   ${theme.info(`    O local está vazio de recuros.`)}`;
  } else {
    msg = `\n >--   `;
  }

  return msg;
}
