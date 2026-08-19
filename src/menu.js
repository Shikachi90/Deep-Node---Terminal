import inquirer from 'inquirer';

export async function menu() {
  const question = await inquirer.prompt([
    {
      type: 'select',
      name: 'menu',
      message: 'Oque deseja fazer:',
      choices: [
        { name: 'NovoJogo', value: 'newGame'},
        { name: 'Continuar', value: 'continue'},
        { name: 'Sair', value: 'exit'},
      ],
    },
  ]);

  console.log(`Bunda: ${JSON.stringify(question)}`);

  if (question.menu === 'newGame') {
    return { value: 'newGame', message: 'Novo jogo iniciado!' };
  } else if (question.menu === 'continue') {
    return { value: 'continue', message: 'Jogo continuado!' };
  } else if (question.menu === 'exit') {
    return
  }
};
