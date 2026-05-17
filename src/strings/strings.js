//String
const text = "Mathematics";

// Read String
console.log(text);

// Check length
console.log(text.length);
console.log("Science and Mathematics".length);

// Check character at index
console.log(text.charAt(5));

// Check index of character(s)
console.log(text.indexOf("t"));
console.log(text.indexOf("mat"));

// lastIndexOf returns the position of the last occurrence of a repeated character
console.log(text.indexOf("a")); // Returns 1
console.log(text.lastIndexOf("a")); // Returns 6

// slice method
console.log(text.slice(5)); // Returns the characters from the given index to the end of the string. Prints "matics"
console.log(text.slice(5,8)); // Returns characters from start index to end index. Prints "mat"
console.log(text.slice(5,2)); // Invalid usage. Returns nothing

// Turn a string into upper or lower case
console.log(text.toUpperCase());
console.log(text.toLowerCase());

// Check if a character(s) present in the string
console.log(text.includes("div"));
console.log(text.includes("mat"));

// split breaks the string where the provided character(s) occur, and returns an indexed array
console.log(text.split("a"));
console.log(text.split("mat"));
console.log(text.split("")); // Returns an indexed array of every character in the string
console.log("John,Jacob,Jason".split(","));
console.log("John Jacob Jason".split(" "));

