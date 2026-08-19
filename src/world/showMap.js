import { locationTypes } from '../../variables/locationTypes.js';
import { letters, selectedLocation } from '../../variables/global.js';

import { theme } from '../../variables/theme.js';

import figures from 'figures';

export function showMap(world) {
  const height = world.length;
  const width = world[0].length;

  let map = '';

  for (let i = -1; i < height; i++) {
    let row = '';

    row += i === -1 ? '  ' : `${theme.rare(letters[i])} `;

    for (let j = 0; j < width; j++) {

      if (i === -1) {
        row += `${theme.rare(j + ' ')}`;
        continue;
      }

      let cell = world[i][j];

      if (i === selectedLocation.y && j === selectedLocation.x) {
        cell = `${theme.danger(figures.square)}`;
      } else if (cell.name in locationTypes) {
        cell = `${theme.success(locationTypes[cell.name].symbol)}`;
      } else {
        cell = ' ';
      }

      row += cell + ' ';

    }
    map += row + '\n';
  }

  return(map);
}
