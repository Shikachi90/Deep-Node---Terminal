import inquirer from 'inquirer';

import { motherShip } from './src/ship.js';
import { menu } from './src/menu.js';

import { initWorld } from './src/world/index.js';

import { showNotice } from './src/notice.js';

async function startGame() {
  console.clear();
  try {
    const result = await menu();

    console.log(`Você escolheu: ${result}`);

    showNotice(result.message);

    if (result.value === "newGame") {
      await motherShip();
    } else if(result.value === "continue") {
      await motherShip();
    }
  } catch (err) {
    if (err.name === "ExitPromptError") {
      console.log("\nSaindo do jogo...");
      process.exit(0);
    }
    throw err;
  }

}

//startGame();
initWorld();
