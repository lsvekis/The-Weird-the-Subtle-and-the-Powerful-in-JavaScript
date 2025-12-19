\
// Chapter 02 — this & Context (Call-Site Rules)
import { log } from "../shared/utils/log.js";

log("ch02", "=== 1) 'this' is decided at CALL TIME ===");
function showThis(label) { log("ch02", label, "this =", this); }
showThis("plain call");

log("ch02", "\n=== 2) Method call => this is the receiver ===");
const user = { name: "Lars", say() { log("ch02", "this.name =", this.name); } };
user.say();

log("ch02", "\n=== 3) Extracting a method loses 'this' ===");
const detached = user.say;
try { detached(); } catch (err) { log("ch02", "detached() error:", err.name, err.message); }

log("ch02", "\n=== 4) Fix: bind ===");
user.say.bind(user)();

log("ch02", "\n=== 5) call/apply ===");
function greet(greeting, punctuation) { log("ch02", `${greeting}, ${this.name}${punctuation}`); }
greet.call({ name: "Sasha" }, "Hello", "!");
greet.apply({ name: "Maria" }, ["Hi", "!!"]);

log("ch02", "\n=== 6) new: constructor call ===");
function Person(name) { this.name = name; }
Person.prototype.say = function () { log("ch02", "Person says:", this.name); };
new Person("Prototype Pete").say();

log("ch02", "\n=== 7) Arrow functions capture this lexically ===");
const obj = {
  name: "Arrow Trap",
  method() {
    log("ch02", "method this.name =", this.name);
    const arrow = () => log("ch02", "arrow this.name =", this.name);
    function regular() { log("ch02", "regular this =", this); }
    arrow();
    regular();
  }
};
obj.method();

log("ch02", "\n=== 8) Callbacks often lose 'this' ===");
const timerDemo = {
  name: "TimerDemo",
  start() {
    log("ch02", "start() this.name =", this.name);
    setTimeout(this.tick, 0);
    setTimeout(this.tick.bind(this), 0);
    setTimeout(() => this.tick(), 0);
  },
  tick() { log("ch02", "tick() this =", this); }
};
timerDemo.start();
