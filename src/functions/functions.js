// Functions are reusable blocks of code that does something.

// Methods are built-in functions. Functions inside objects.

const myString = new String("Some String").toUpperCase(); // A method because this is built-in
console.log(myString);

"Some Other String".toUpperCase();
// This string is not an object, but methods are available. Because of Autoboxing
// Autoboxing is when JS automatically temporarily wraps primitives inside objects

{
    doSomething();

    // Function declaration
    function doSomething() {
        console.log("Something");
    }

    // This is called Hoisting. function can be called before its initialized.
    // This is because JS has 2 phases. Creation and Execution. During Creation phase, all the functions and variables are registered in memory.
    // Hoisting is only possible in this type of functions
    // But it's recommended to avoid this as a best practice
}

{
    // Function Expression
    const doSomething = function () {
        console.log("Something");
    }

    // This is also possible but rare. Giving a name to the function. Named Function Expression
    const doMore = function doMore() {
        console.log("More");
    }

    doMore();
}

{
    //Arrow function
    const doSomething = () => {
        console.log("Something");
    }

    //short forms
    const add = (x,y) => x + y;
    const square = x => x * x;
}

// Methods in JS
const user = {
    name: "John",
    greet() {
        console.log("Hello");
    }
};