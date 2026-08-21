import { showMap } from './showMap.js';

import { height, width, world, randomInt } from '../../variables/global.js';

import { locationTypes } from '../../variables/locationTypes.js';

import { loots } from '../../variables/itemList.js';

export async function createWorld() {

  for (let i = 0; i < height; i++) {
    world[i] = [];
    for (let j = 0; j < width; j++) {
      world[i][j] = "0";

      generateRandomLocations(world, { x: j, y: i }, "empty");
    }
  }

  const LocMin = 5;
  const LocMax = 12;

  const locationsNum = Math.floor(Math.random() * (LocMax - LocMin + 1)) + LocMin;

  for (let i = 0; i < locationsNum; i++) {
    const keys = Object.keys(locationTypes);
    let locationType = keys[Math.floor(Math.random() * keys.length)];

    if(i === 0) locationType = "forest";
    else if(i === 1) locationType = "forest";
    else if(i === 2) locationType = "vein";
    else if(i === 3) locationType = "vein";
    else if(i === 4) locationType = "wreck";

    const x = Math.floor(Math.random() * world[0].length);
    const y = Math.floor(Math.random() * world.length);

    generateRandomLocations(world, { x, y }, locationType)
  }
}

function generateRandomLocations(world, { x, y }, locationType) {

  let result = {
    name: locationType,
    resources: distributeResources(locationType),
    initialTotal: 0,
    initialTotalLoot: 0,
    depleted: false
  }

  result.initialTotal = somarLocal(result.resources);
  result.initialTotalLoot = somarLoot(loots?.[locationType]);

  world[y][x] = result;

}


function distributeResources(locationType) {
  const lootTable = loots[locationType];

  let stock = {};

  for(const entry in lootTable) {
    stock[lootTable[entry].id] = randomInt(lootTable[entry].min, lootTable[entry].max);
  }
  return stock;
}

export function somarLoot(loot, localLoot) {
  let result = 0;
  for (const key in loot) {
    if (localLoot !== undefined) {
      if (localLoot[loot[key].id]) {
        result += loot[key].rarity;
        continue;
      }

    } else {
      result += loot[key].rarity;
    }
  }
  return result;
}

function somarLocal(res) {
  let result = 0;
  for (const key in res) {
    result += res[key];
  }
  return result;
}
