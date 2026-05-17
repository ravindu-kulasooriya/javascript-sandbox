import eating from "./esModule.js";
import {drinkWine, spreadMayonnaise as spreadMayo} from "./esModule.js"; // We can rename the imports because there can be multiple functions with same name

console.log(eating());
console.log(drinkWine());
console.log(spreadMayo());

console.log("\n");

import * as actions from "./esModule.js"; // We can import all the functions at once and store them in a variable like this

console.log(actions.default());
console.log(actions.drinkWine());

// Below is how importing with CommonJS happened
// const { meltCheese, cookMeat } = require('./commonJS.js');
//
// console.log(meltCheese());
// console.log(cookMeat());