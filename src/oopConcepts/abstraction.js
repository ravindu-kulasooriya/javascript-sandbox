class CoffeeMachine {
    start() {
        this.#heatWater();
        this.#brewCoffee();
        console.log("Coffee ready!");
    }

    #heatWater() {
        console.log("Heating water...");
    }

    #brewCoffee() {
        console.log("Brewing coffee...");
    }
}

const machine = new CoffeeMachine();

machine.start(); // The Coffee machine will start. But the internal steps and their logic are hidden.