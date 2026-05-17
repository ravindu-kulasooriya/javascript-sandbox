// An Integer is a whole number
const myNumber = 42;

//A number with a decimal point is a float
const myFloat = 42.01;

console.log(myFloat); // Prints 42 if the value was 42.0

const myString = "42";

console.log(myString + 3); // Prints 423 (string)

// Number function can convert strings to numbers
console.log(Number(myString));

// This prints NaN, which stands for Not a Number
console.log(Number("value"));

// Check if a number is an integer
console.log(Number.isInteger(myNumber));
console.log(Number.isInteger(myFloat));

// Converts strings into floating point numbers. If not possible (contains only string), returns NaN
console.log(Number.parseFloat("reee")); // NaN
console.log(Number.parseFloat(myString)); // 42
console.log(Number.parseFloat(myString+"reee")); // 42

const anotherString = "42.345asd";
const anotherFloat = 42.3456;

// toFixed method rounds up decimals and limits the decimal count.
console.log(Number.parseFloat(anotherString).toFixed(2));
console.log(anotherFloat.toFixed(2));