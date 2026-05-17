class Bird {
    fly() {
        console.log("Flying");
    }
}

class Penguin extends Bird {
    fly() {
        throw new Error("Penguins can't fly");
    }
}

// In this case, code might crash when a Penguin is provided.
// Liskov Substitution is, child classes should be replaceable with their parent classes, without breaking behavior.

class Bird {}

class FlyingBird extends Bird {
    fly() {
        console.log("Flying");
    }
}

class Sparrow extends FlyingBird {}

class Penguin extends Bird {
    swim() {
        console.log("Swimming");
    }
}

// Now the child classes do not block the parent's behavior.