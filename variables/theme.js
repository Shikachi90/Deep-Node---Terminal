// theme.js
import chalk from 'chalk';

export const theme = {
  success: chalk.green,
  danger: chalk.red,
  warning: chalk.yellow,
  info: chalk.cyan,
  rare: chalk.magenta,
  dim: chalk.gray,
  resourceName: chalk.bold.white,
  quantity: chalk.bold.yellow,


};

export function highlightEx(text) {

  return theme.quantity.bgBlue(`\n -=${theme.quantity(text)} =-\n`)
}