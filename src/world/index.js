import { createWorld } from './createWorld.js';
import { navegateWorld } from './navegateWorld.js';
import { showMap } from './showMap.js';
import { world } from '../../variables/global.js';

export async function initWorld() {
  if (typeof world === 'object' && world.length === 0) {
    console.log('Inicializando o mundo...');
    await createWorld();
  }

  await navegateWorld(world);

}
