// Chapter 01 — Exercises (Scope & Closures)
import { log } from "../shared/utils/log.js";

export function makeLogger(prefix) {
  return function (message) {
    console.log(`[${prefix}] ${message}`);
  };
}

const info = makeLogger("INFO");
info("Exercise 1 working");

export function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      result = fn(...args);
      called = true;
    }
    return result;
  };
}

const init = once(() => {
  log("ch01", "init() ran");
  return { startedAt: Date.now() };
});
log("ch01", "init #1", init());
log("ch01", "init #2", init());

export function createIdGenerator(start = 0) {
  let current = start;
  return function () {
    current += 1;
    return current;
  };
}
const nextId = createIdGenerator(100);
log("ch01", "id:", nextId(), nextId(), nextId());

export function fixLoopCallbacks() {
  const callbacks = [];
  // TODO: Fix this (currently [3,3,3])
  for (var i = 0; i < 3; i++) {
    callbacks.push(() => i);
  }
  return callbacks;
}
const callbacks = fixLoopCallbacks();
log("ch01", "fixLoopCallbacks output:", callbacks.map(fn => fn()));

export function memoize(fn) {
  const cache = new Map();
  return function (arg) {
    if (cache.has(arg)) return cache.get(arg);
    const value = fn(arg);
    cache.set(arg, value);
    return value;
  };
}

const slowSquare = n => {
  let total = 0;
  for (let i = 0; i < 500000; i++) total += i % 3;
  return n * n;
};
const fastSquare = memoize(slowSquare);

console.time("square first");
log("ch01", "square:", fastSquare(12));
console.timeEnd("square first");
console.time("square cached");
log("ch01", "square:", fastSquare(12));
console.timeEnd("square cached");
