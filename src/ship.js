import inquirer from 'inquirer';

export async function motherShip() {

  console.log(`\n --= Você está na nave mãe no momento!! =-- \n`);

  const question01 = await inquirer.prompt([
    {
      type: 'select',
      name: 'shipAct',
      message: '\n --: Oque deseja fazer? \n',
      choices: [
        { name: 'Iniciar Run', value: 'start'},
        { name: 'Ver Estoque', value: 'inventory'},
        { name: 'Sair', value: 'exit'},
      ],
    },
  ]);

  if (question01.shipAct === 'start') {
    return { value: 'start', message: 'Entrando no planeta!' };
  } else if (question01.shipAct === 'inventory') {
    return { value: 'inventory', message: 'Vendo Estoque!' };
  } else if (question01.shipAct === 'exit') {
    return { value: 'exit', message: 'Saindo...' };
  }

  // inquirer.prompt(question01).then(
  //   (respostas) => {
  //     console.log('\n--- Resultado do Turno ---');
  //     console.log(respostas);

  //     if (respostas.menu === 'start') {
  //       return respostas;
  //     } else if(respostas.menu === 'inventory') {
  //       return respostas;
  //     } else if(respostas.menu === 'exit') {
  //       process.exit();
  //     }
  //   },
  // );
}
