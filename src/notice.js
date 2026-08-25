import { theme } from "../variables/theme.js";
import { centerBlock } from "./showHud.js";

export function showNotice(message) {
  console.clear();
  console.log(centerBlock(
    `\n ${theme.rare(">-=>")} ${theme.rare(message)} \n\n`,
  ));
}
