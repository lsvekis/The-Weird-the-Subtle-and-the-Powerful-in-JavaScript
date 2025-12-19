import { log } from "../shared/utils/log.js";

log("ch06", "=== Prototypes are just objects ===");

const animal = { eats: true };
const dog = Object.create(animal);
dog.barks = true;

log("ch06", "dog.barks:", dog.barks);
log("ch06", "dog.eats (from prototype):", dog.eats);
log("ch06", "animal.isPrototypeOf(dog):", animal.isPrototypeOf(dog));

log("ch06", "=== Prototype chain lookup ===");
log("ch06", "dog.hasOwnProperty('eats'):", dog.hasOwnProperty("eats"));
log("ch06", "'eats' in dog:", "eats" in dog);
