const myArray = [];

myArray[0] = "John";
myArray[1] = 1001;
myArray[2] = "Jane";

console.log(myArray);

console.log("\n");

const length = myArray.push(true); // push method adds to an array. Returns the new length of the array

console.log(length);
console.log(myArray);

console.log("\n");

const lastItem = myArray.pop(); // This method retrieves the last item and removes it from the array

console.log(lastItem);
console.log(myArray);

console.log("\n");

const newLength = myArray.unshift(42); // Also adds to an array. But at the beginning instead of end. Also returns the new length of the array

console.log(newLength);
console.log(myArray);

console.log("\n");

const firstItem = myArray.shift(); // shift is like pop. But instead of last item, it removes and returns the first item

console.log(firstItem);
console.log(myArray);

console.log("\n");

// IMPORTANT: All the addition and removal done here, changes the length of the array. There won't be indexes with undefined values

//There are few ways to delete a specific item from an array. Below is one of them
console.log(myArray);
delete myArray[2]; // But if we do this, the 2nd index will have undefined value. The length will not be shifted
console.log(myArray);

console.log("\n");

// splice method. Syntax: array.splice(start, deleteCount, item1, item2, ...)
{
    let myArray = [1, 2, 3, 4, 5];

    const removed = myArray.splice(1, 2); // This fixes the above problem. The first param says the start index, second one says how many items need to be removed from that point

    console.log(myArray); // [1, 4, 5]
    console.log(removed); // [2, 3]

    console.log("\n");

    myArray.splice(2, 0, 3, 4); // splice can be used to add elements
    console.log(myArray); // [ 1, 4, 3, 4, 5 ]

    console.log("\n");

    const arr = [1, 2, 3, 4];

    arr.splice(1, 2, 9, 10); // And replace elements
    console.log(arr); // [1, 9, 10, 4]. Removed [2, 3] and inserted [9, 10]

    console.log("\n");

    arr.splice(2); // This removes everything after the given index
    console.log(arr); // [1, 9]
}

console.log("\n");

//slice method is used to separate an array using specific indexes
{
    const arr = [1, 2, 3, 4, 5];

    let newArray = arr.slice(2); // Returns everything after (including) the 2 index
    console.log(newArray);

    console.log("\n");

    newArray = arr.slice(2,4); // Returns everything after the index 2 and before index 4 (not included)
    console.log(newArray);

    console.log("\n");
}

myArray[2] = "January"; // Replaced undefined

console.log(myArray);
myArray.reverse(); // Exact same array, but reversed
console.log(myArray);

console.log("\n");

const numbers = [1, 2, 3, 4, 5];

const newString = numbers.join(); // join method combines the elements in the array and separates them using a comma (default)
console.log(newString);

console.log("\n");

const newArray = newString.split(","); // This converts it back to an array
console.log(newArray);

console.log("\n");

const arrayA = [1, 2, 3];
const arrayB = [4, 5, 6];

const arrayC = arrayA.concat(arrayB); // The concat method adds an array to another array
console.log(arrayC);

console.log("\n");

// There is a new way to do the same thing. We can use the spread operator (...)

let arrayD = [...arrayA, ...arrayB]; // The spread operator takes the values in the array and spread them like individual elements
console.log(arrayD);

arrayD = [arrayA, arrayB]; // This would just be an array with 2 arrays inside it
console.log(arrayD);