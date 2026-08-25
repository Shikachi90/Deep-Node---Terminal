
import { select } from "@inquirer/prompts";
import { theme, highlightEx } from "../variables/theme.js";
import { centerBlock, showShipInventory } from "./showHud.js";

export async function motherShip(news) {
    console.log(
        centerBlock(
            `\n ${theme.quantity.bold("--= Você está na nave mãe no momento!! =--")} \n`
        )
    );

    console.log(news ?? "");

    const choices = [
        { name: "Status", value: "stats" },
        { name: "Oficina", value: "shop" },
        { name: "Explorar superfície", value: "start" },
    ];

    for (const i in choices) {
        const choice = choices[i];
        const result = ` ${theme.resourceName(`[${Number(i) + 1}]`)} - ${choice.name}`

        choices[i].name = result;
    }

    const shipAct = await select({
        message: `\n${theme.success("   >-  O que deseja fazer?\n")}`,
        choices,
        theme: {
            icon: { cursor: "" }, // troca a setinha padrão
            style: {
                // destaque visual extra na opção que o jogador está sobre
                // highlight: (text) => chalk.bgCyan.black.bold(` ${text} `),
                highlight: (text) => highlightEx(text),
            },
        },
    });

    if (shipAct === "stats") {
        showShipInventory();
    } else if (shipAct === "inventory") {
        return { value: "inventory", message: "Vendo Estoque!" };
    } else if (shipAct === "exit") {
        return { value: "exit", message: "Saindo..." };
    } else if (shipAct === "stats" || shipAct === "shop") {
        // essas duas opções existem nos choices mas ainda não têm tratamento aqui —
        // provavelmente o próximo passo (telas de Status/Oficina que já desenhamos)
        return { value: shipAct, message: "" };
    }
}
    function stats() {

    }