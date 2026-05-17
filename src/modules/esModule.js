// default is not a must. It means that if someone imported a function from this file without specifying an accurate name, the default function will be the one returned
export default function eatBread(){
    return "Eating the Bread";
}

// export default eatBread = () => { // This is an invalid syntax
//     return "Eating the Bread";
// }

// These 2 aren't default (there can only be one default), so the import statement must include the specific names of these functions
export const drinkWine = () => {
    return "Drinking the Wine";
}

export const spreadMayonnaise = () => {
    return "Spreading the Mayonnaise";
}

// This is also allowed:
// export default eatBread;
// export { drinkWine, spreadMayonnaise };

// IMPORTANT: This is ES module. To enable this, add "type" : "module" in the package.json file