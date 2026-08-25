export var height = 10; // altura que o mundo vai ter
export var width = 10; // largura que o mundo vai ter
export var world = [];

export var selectedLocation = { x: null, y: null };

export const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export let life = 10;
export let lifeMax = 10;
export let oxygen = 20;
export let oxygenMax = 20;
export let inventory = {};
export let shipinventory = {};
export let shipUpgrades = [
  {name: "Os", lvl: 1, lvlMax: 5},
  {name: "Casco", lvl: 1, lvlMax: 5},
  {name: "Carga", lvl: 1, lvlMax: 5},
]

export function setWorld(content) {
  world = content;
}

export function setSelectedLocation(x, y) {
  selectedLocation = { x: x, y: y };
}

export function addItemInv(itemId, amount) {
  inventory[itemId] = (inventory[itemId] || 0) + amount;
}

export function removeItemInv(itemId, amount) {
  inventory[itemId] = (inventory[itemId] || 0) - amount;
}

export function addIntToShipInv() {
  for (let item in inventory) {
    const invItem = inventory[item]
    const shipInvItem = shipinventory[item]
    if(shipInvItem) {
      shipinventory[item] += shipInvItem + invItem;
    } else {
      shipinventory[item] = invItem;
    }
  }
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
