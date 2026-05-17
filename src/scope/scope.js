var x = 1;
var x = 2;

console.log(`global: ${x}`); // Will not return an error. Because var allows redeclaration. Prints 2

function myFunction() {

    var x = 5; // Function scoped variable. Does not affect global scope

    console.log(`function: ${x}`);
    {
        var x = 10; // Since var is function scoped and NOT block scoped, this does not create a new variable
        console.log(`block: ${x}`);
    }
    console.log(`function: ${x}`);
}

myFunction();

console.log(`global: ${x}`); // Proof that the function x did not affect global x

// IMPORTANT: Since var can be unpredictable, avoid using it. Stick to let and const