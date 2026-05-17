// A JS object
const vehicle = {
    tires:4,
    engine: ()=> { // JS objects can store functions and arrays as well
        return "Engine roars";
    }
}

console.log(vehicle.tires); // We refer to the generic vehicle object

const truck = Object.create(vehicle); // We just created a child of the generic vehicle object using it as the prototype

truck.doors = 2
console.log(truck); // Prints { doors: 2 }

console.log(truck.tires);
console.log(truck.engine()); // Inheritance. These are inherited from the prototype
console.log(truck); // But they don't get shown here

// We can override the inherited values and functions. Then the new ones will be used

const characters = {
    main: "Mikan",
    friend: "Hotaru",
    partner: "Natsume",
    teacher: "Narumi"
}

console.log(Object.keys(characters)); // Prints the keys of the object
console.log(Object.values(characters)); // Prints the values

for(let character in characters){ // This is a for...in loop. It loops over the keys in an object. character is key
    console.log(characters[character]); // Prints the values
}

console.log("\n");

const { friend: character} = characters; // This process is called destructuring objects. We're pulling the key 'friend' from the object and assigning its value to our own variable
console.log(character);

console.log("\n");

function printMainCharacter({main}){ // Destructuring the object
    console.log(`Main character is ${main}`);
}
printMainCharacter(characters); // Main character is Mikan