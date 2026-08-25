import inquirer from "inquirer";
import {
  letters,
  width,
  height,
  setSelectedLocation,
  randomInt,
  world,
} from "../../variables/global.js";
import { showHud } from "../showHud.js";

import { enterLocal } from "./enterLocal.js";

import { theme } from "../../variables/theme.js";

import { locationTypes } from "../../variables/locationTypes.js";

export async function navegateWorld(error) {
  //showMap(world);
  showHud("map", world);
  console.log(error ? `${theme.danger(`\n!   > ${error}}\n`)}` : "");
  const question = await inquirer.prompt([
    {
      type: "input",
      name: "location",
      message: `Aonde você deseja ir? ${theme.info(`(digite a ${theme.warning(`letra da linha`)} e ${theme.warning(`logo depois o número da coluna`)})`)}\n > `,
    },
  ]);

  let location = question.location;
  location = location.replace(/\s+/g, "");

  let isValid = isValidLocation(location);

  if (isValid.isValid) {
    const { x, y } = parsePos(location);
    const locationType =
      world[y][x].name !== undefined ? world[y][x] : { name: "Nada" };

    setSelectedLocation(x, y);

    showHud("map", world);

    console.log(
      `\n Pela sua analise, esse local ainda tem: ${somarStatusLocal(world[y][x])} de todo seu recurso natural! \n\n`,
    );
    const confirmQuestion = await inquirer.prompt([
      {
        type: "confirm",
        name: "confirm",
        message: `Deseja confirmar a localização? Você escolheu: ${theme.info(question.location)} aonde tem: ${locationType?.name}`,
      },
    ]);

    setSelectedLocation(null, null);
    if (confirmQuestion.confirm === false) {
      navegateWorld();
      return;
    } else {
      const descMsgs = locationTypes[locationType.name]?.descriptions;
      const indexMsg = randomInt(0, descMsgs.length - 1);
      const msg = `\n\n     >   " ${theme.info(descMsgs[indexMsg])} " \n\n`;

      enterLocal(world, locationType, msg);
    }
  } else {
    const error = `Localização inválida: ${isValid.error}`;
    navegateWorld(error);
    return;
  }

  function parsePos(location) {
    const letter = location[0];
    const number = location[1];
    const y = letters.indexOf(letter);
    const x = Number(number);
    return { x, y };
  }
}

function isValidLocation(location) {
  if (!location)
    return { isValid: false, error: "Preencha com alguma localização" };

  const letter = location[0];
  const number = location[1];

  if (!letter || !number)
    return {
      isValid: false,
      error: "Deve conter ao menos uma letra e um número valido",
    };

  if (!letters.includes(letter))
    return { isValid: false, error: "O primeiro caractere deve ser uma letra" };

  if (isNaN(number))
    return { isValid: false, error: "O segundo caractere deve ser um número" };

  if (letters.indexOf(letter) > height)
    return {
      isValid: false,
      error: "A letra deve estar dentro do limite do mapa",
    };

  if (number > width)
    return {
      isValid: false,
      error: "O número deve estar dentro do limite do mapa",
    };

  console.log(`Você está indo para: ${location}`);

  return { isValid: true };
}

function somarStatusLocal(res) {
  let new_total = 0;
  for (const key in res.resources) {
    new_total += res.resources[key];
  }
  let percentual = Math.round((new_total / res.initialTotal) * 100);

  if (percentual <= 5) {
    percentual = 0;
    res.depleted = true;
  }

  const pct = percentual / 100;
  if (pct > 0.5) return theme.success(`${percentual}%`);
  if (pct > 0.2) return theme.warning(`${percentual}%`);
}
