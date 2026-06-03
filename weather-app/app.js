const yargs = require("yargs");
const chalk = require("chalk");

const argv = yargs(process.argv.slice(2)).parse();
console.log(chalk.bold.underline.white(argv.city.trim() + " weather:\n"));

switch(argv.city.trim()) {

  case "Chicago":
    console.log(chalk.gray("65 ") + chalk.bgGray("Windy"));
    break;

  case "St. Louis":
    console.log(chalk.yellow("87 ") + chalk.bgYellow("Sunny"));
    break;

  case "Seattle":
    console.log(chalk.blue("63 ") + chalk.bgBlue("Rainy"));
    break;

  case "Green Bay":
    console.log(chalk.cyan("35 ") + chalk.bgCyan("Icy"));
    break;

  case "Phoenix":
    console.log(chalk.redBright("112 ") + chalk.bgRedBright("Heat Advisory"));
    break;

  case "London":
    console.log(chalk.gray("72 ") + chalk.bgGray("Foggy"));
    break;

  case "Toronto":
    console.log(chalk.white("25 ") + chalk.bgWhite("Snowy"));
    break;

  default:
    console.log(chalk.white("Data unknown!"));
} 

/*
○ The purpose of package.json in managing dependencies.
The package.json file contains a list of all installed dependencies and their version. This ensures that
anyone cloning the project installs the same modules and same versions.

○ Why node_modules should not be included in version control.
node-modules contains all the code for the modules that we installed. It does not make sense for us to upload
all that code to github or have multiple versions in version control because anyone who wants to run our code
can simply run npm-install for themselves and get the modules.

○ How npm install reinstalls dependencies and its importance in collaborative projects.
Since we are not including the files for our dependencies in version control when we share our code, using
npm install will correctly reinstall all dependencies at the correct version for collaborators to work on.
*/