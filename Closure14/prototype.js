// function Car(brand){
//     this.brand = brand;
// }

// Car.prototype.drive = function(){
//     console.log(`${this.brand} is driving...`);
// }

// const car1=new Car("Tesla");
// const car2 = new Car("Thar");

// car1.drive();
// car2.drive();

//eXAMPLE OF BOTH PROTOTYPE AND IHERITANCE

// Parent constructor function
function Car(brand) {
    this.brand = brand;
}

// Add method to parent prototype
Car.prototype.drive = function() {
    console.log(`${this.brand} is driving...`);
};

// Child constructor function
function ElectricCar(brand, battery) {
    // Call the parent constructor
    Car.call(this, brand);  // Inherit 'brand' property
    this.battery = battery;
}

// Inherit the parent prototype methods
ElectricCar.prototype = Object.create(Car.prototype);

// Fix the constructor reference
ElectricCar.prototype.constructor = ElectricCar;

// Add new method specific to ElectricCar
ElectricCar.prototype.charge = function() {
    console.log(`${this.brand} is charging with a ${this.battery} battery.`);
};

// Create instances
const car1 = new Car("Thar");
const car2 = new ElectricCar("Tesla", "100 kWh");

// Call methods
car1.drive();       // Output: Thar is driving...
car2.drive();       // Output: Tesla is driving...  (inherited from Car)
car2.charge();      // Output: Tesla is charging with a 100 kWh battery.


