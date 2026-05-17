// A high order functions is a function that either,
// Takes one or more functions as a parameter(s)
// Or Returns a function as a result
// Or both

const array = Array("12,13,14,12,14");

array.forEach(item => { // A high order function
    console.log(item);
})

console.log("\n");

class User{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

const users = [
    new User("John", 23),
    new User("Joe", 26),
    new User("Jane", 17),
    new User("Jacob", 20),
];

// This is a high order function used to filter an array
const filteredUsers = users.filter(user => user.name.includes("o"));

console.log(filteredUsers);

console.log("\n");

// map is used to transform items in an array and return a new array that contains the changed items
const userInfo = users.map(user => {
    return {
        username: user.name,
        isAdult: user.age >= 18
    };
});

console.log(userInfo);

array.map((element, index, array) => { // The full syntax. index and array are optional
    return newValue;
});

console.log("\n");

// The reduce method can combine the filter and map when we're dealing with large datasets
const result = users.reduce((acc, user) => {
    if (user.name.includes("o")) {
        acc.push({
            username: user.name,
            isAdult: user.age >= 18
        });
    }
    return acc;
}, []);

console.log(result);

// But this is less readable. Stick to filter and map when you can. below is the syntax

array.reduce((accumulator, currentValue, index, array) => {
    return updatedAccumulator;
}, initialValue);

// accumulator → stores the result as it builds up
// currentValue → current item in the array
// initialValue → starting value of the accumulator