import { log } from "../shared/utils/log.js";

function Vehicle(type) {
  this.type = type;
}
Vehicle.prototype.move = function () {
  log("ch07", `${this.type} moves`);
};

function Car(brand) {
  Vehicle.call(this, "car");
  this.brand = brand;
}
Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

Car.prototype.honk = function () {
  log("ch07", `${this.brand} honks`);
};

const car = new Car("Ford");
car.move();
car.honk();
