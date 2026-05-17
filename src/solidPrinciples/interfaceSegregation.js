class Worker {
    work() {}
    eat() {}
}

class Robot extends Worker {
    eat() {
        throw new Error("Robot doesn't eat");
    }
}

// The robot is forced to implement irrelevant behavior.
// The subclasses should not be forced to implement behaviors they do not use.

class Workable {
    work() {}
}

class Eatable {
    eat() {}
}

class HumanWorker extends Workable {
    work() {
        console.log("Working");
    }

    eat() {
        console.log("Eating");
    }
}

class RobotWorker extends Workable {
    work() {
        console.log("Robot working");
    }
}

// Now the objects only contains the behavior they actually need.