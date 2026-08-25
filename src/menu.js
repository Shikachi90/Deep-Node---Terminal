import { select } from "@inquirer/prompts";
import { save } from "./save.js";
import { theme, highlightEx } from "../variables/theme.js";

export async function menu() {
  let choices = [{ name: theme.quantity("Novo Jogo"), value: "newGame" }];

  if (await save()) {
    choices.push({ name: theme.quantity("Continuar"), value: "continue" });
  }

  choices.push({ name: theme.danger("Sair"), value: "exit" });

  for (const i in choices) {
    const choice = choices[i];
    const result = ` ${theme.resourceName(`[${Number(i) + 1}]`)} - ${choice.name}`;

    choices[i].name = result;
  }

  // Mesmo padrão do ship.js: select() no lugar de inquirer.prompt([{ type: "select", ... }]),
  // e o retorno já é o valor escolhido direto (não mais um objeto { menu: valor }).
  const menuAct = await select({
    message: `\n  ${theme.success("  >-     O que deseja fazer:")} \n\n`,
    choices,
    theme: {
      icon: { cursor: "" },
      style: {
        highlight: (text) => highlightEx(text),
      },
    },
  });

  if (menuAct === "newGame") {
    return { value: "newGame", message: "Novo jogo iniciado!" };
  } else if (menuAct === "continue") {
    return { value: "continue", message: "Jogo continuado!" };
  } else if (menuAct === "exit") {
    return { value: "exit", message: "Saindo do jogo!" };
  }
}