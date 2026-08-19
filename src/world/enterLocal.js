import inquirer from 'inquirer';
import { letters, width, height, selectedLocation, setSelectedLocation, addItemInv, inventory, collectMsg } from '../../variables/global.js';
import { showHud } from '../showHud.js';

import { theme } from '../../variables/theme.js';

import { locationTypes } from '../../variables/locationTypes.js';

import { loots } from '../../variables/itemList.js';
import { navegateWorld } from './navegateWorld.js';

export async function enterLocal(world, selectedLocation, msg) {

  showHud("local");
  console.log(msg ?? "");

  const locationType = locationTypes[selectedLocation.name]

  console.log("\n\n Selected Location: \n")
  console.log(selectedLocation)

  const question01 = await inquirer.prompt([
    {
      type: 'select',
      name: 'action',
      message: `Oque você deseja fazer? ( Nesse local, ainda tem ${theme.success(somarStatusLocal(selectedLocation)+"%")} de recursos disponíveis)\n`,
      choices: locationType.actions
    },
  ]);

  if (question01.action === "exit") {

    navegateWorld(world);
  } else if (question01.action === "collect") {
    const stockRes = await collect(selectedLocation, loots[selectedLocation.name])
    enterLocal(world, selectedLocation, stockRes)
  } else if (question01.action === "inventory") {
    await showHud("inventory")
    enterLocal(world, selectedLocation, msg)
  } else if (question01.action === "test") {
    console.log("\n\n Selected Location: \n")
    console.log(selectedLocation)

    enterLocal(world, selectedLocation)

  }
}

async function collect(location, lootTable) {
  let stock = {};
  const rolls = randomInt(1, 4);

  for (let i = 0; i < rolls; i++) {
    const choose = weightedPick(lootTable, location);
    console.log(`Choose: ${JSON.stringify(choose)} \n`)
    if (!choose) {
      break;
    }
    const much = randomInt(choose.minPerCollect, choose.maxPerCollect)

    if (location.resources[choose.id] < much) {
      stock[choose.id] = (stock[choose.id] || 0) + location.resources[choose.id];
      location.resources[choose.id] -= stock[choose.id]
      addItemInv(choose.id, location.resources[choose.id]);

    } else {
      stock[choose.id] = (stock[choose.id] || 0) + much;
      location.resources[choose.id] -= much
      addItemInv(choose.id, much);
    }

  }

  function weightedPick(table, location) {

    let totalWeight = randomInt(0, location.initialTotalLoot);
    for (let i = 0; i < table.length; i++) {
      if (location.resources[table[i].id] > 0) {
        console.log(`O item é ${table[i].id} (${location.resources[table[i].id]}) totalWeight : ${totalWeight} - ${table[i].rarity} = ${totalWeight - table[i].rarity}`)
        totalWeight -= table[i].rarity

        if (totalWeight <= 0) {
          return table[i]
        } else {
          console.log(`AI AI AI ${table[i].id} (${location.resources[table[i].id]}) Não é zero, porém totalWeight é ${totalWeight}`)
        }
      } else {
        console.log(`EI EI EI EI OS RECURSOS SÃO MENORES QUE 0`);
        break;
      }
    }
    return null;
  }



  return await collectMsg(location.name, stock);

}


function somarStatusLocal(res) {

  let new_total = 0
  for (const key in res.resources) {
    new_total += res.resources[key];
  }
  const percentual = Math.round((new_total / res.initialTotal) * 100)

  if (percentual <= 5) {
    percentual = 0;
    res.depleted = true;
  }

  return percentual;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
