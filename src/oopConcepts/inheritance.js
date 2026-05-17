class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(`${this.name} makes a sound`);
    }
}

class Dog extends Animal {
    bark() {
        console.log(`${this.name} barks`);
    }
}

const dog = new Dog("Max"); // Must pass a name because the parent needs it. Otherwise, its undefined.

dog.speak(); // Dog inherits the speak method from its parent.
dog.bark();

// IMPORTANT: In the constructor, super method calls the constructor of the parent