\
// Chapter 02 — Exercises (this & Context)
import { log } from "../shared/utils/log.js";

export function exercise1() {
  const person = { name: "Lars", sayHello() { console.log(`Hello, ${this.name}!`); } };
  const fn = person.sayHello;
  const fixed = fn.bind(person);
  fixed();
}

export function bindOnce(fn, thisArg) {
  return function (...args) { return fn.apply(thisArg, args); };
}

export function exercise2() {
  const user = { name: "Sasha" };
  function show() { return this.name; }
  const bound = bindOnce(show, user);
  log("ch02", "exercise2:", bound());
}

export function exercise3() {
  const obj = {
    name: "TimerFix",
    tick() { log("ch02", "tick name =", this.name); },
    start() { setTimeout(() => this.tick(), 0); }
  };
  obj.start();
}

export function exercise4() {
  const demo = {
    name: "ArrowVsRegular",
    run() {
      const arrow = () => log("ch02", "arrow this.name =", this.name);
      function regular() { log("ch02", "regular this =", this); }
      arrow(); regular();
    }
  };
  demo.run();
}

export function makeHandler(obj, methodName) {
  return function (...args) { return obj[methodName].apply(obj, args); };
}

export function exercise5() {
  const button = { label: "Save", onClick(event) { log("ch02", `Clicked ${this.label} with`, event.type); } };
  const handler = makeHandler(button, "onClick");
  handler({ type: "click" });
}

exercise1(); exercise2(); exercise3(); exercise4(); exercise5();
