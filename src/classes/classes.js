// JS class
class Pizza{

    constructor(type, size){
        this._type = type;
        this._size = size;
        this._crust = "Original";
    }

    // IMPORTANT: The reason why we put an underscore is to tell other devs that these variables must be private and only be changed from inside the class
    // But there is a better way to fix this

    set crust(crust){ // You can just make a setCrust method. But remember that in JS, set and get keywords exists for encapsulation
        this._crust = crust;
    }

    get crust(){
        return this._crust;
    }

    bake() {
        console.log(`Baking a ${this._size} ${this._type} ${this._crust} crust pizza`);
    }
}

const pizza = new Pizza("Cheese", "small");
pizza.crust = "thin"; // If a setCrust method exists, pizza.setCrust("thin")
pizza.bake();

console.log("\n");

class Car{

    doors;
    #brand; // IMPORTANT: To make a field private, simply add a # to the start.
    //Private variables must be declared in the class scope outside the methods. If not, compiler error. Unlike public ones (doors). Declaring them is not mandatory

    constructor(doors, brand){
        this.doors = doors;
        this.#brand = brand;
    }

    getBrand(){
        return this.#brand;
    }
}

const car = new Car(2, "Nissan");
console.log(car.getBrand());
console.log(car.doors); // This will work because doors is not a private variable
// console.log(car.#brand); // This will return a compiler error