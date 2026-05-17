//Syntax -> condition ? ifTrue : ifFalse ;

const condition = true;

let statement = condition ? "condition is true" : "condition is false";

console.log(statement);

// Multiple conditions using ternary operations
{
    let soup;
    let isCustomerBanned = false;

    let response = isCustomerBanned ? "Sorry we cannot serve you" :
        soup ? `We have ${soup} today` : "Sorry we are out of soup today";

    console.log(response);
}

{
    let soup = "Chicken Soup";
    let isCustomerBanned = false;

    let response = isCustomerBanned ? "Sorry we cannot serve you" :
        soup ? `We have ${soup} today` : "Sorry we are out of soup today";

    console.log(response);
}