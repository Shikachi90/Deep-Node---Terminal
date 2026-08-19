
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

export async function collectMsg(type, itens) {
  let msgs = [];
  if (type === "forest") {
    msgs.push(`Explorando você encontrou`);
    msgs.push(`Dando uma olhada na floresta profunda, você acha`);
    msgs.push(`Você encontrou:`);

    let msg = msgs[Math.floor(Math.random() * msgs.length)];
    msg = `\n >--   ${msg} `

    for (const item in itens) {
      msg += ` + ${item} : ${itens[item]}`;
    }
    return msg;
  }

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
