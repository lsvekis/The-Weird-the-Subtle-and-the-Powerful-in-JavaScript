\
// Chapter 03 — Exercises (Hoisting & TDZ)
import { log } from "../shared/utils/log.js";

/**
 * Exercise 1:
 * What does this log and why?
 * - Write your prediction, then run.
 */
export function exercise1() {
  function test() {
    log("ch03", "x =", x);
    var x = 5;
    log("ch03", "x =", x);
  }
  test();
}

/**
 * Exercise 2:
 * Fix this code so it logs 10, not throws.
 */
export function exercise2() {
  try {
    // TODO: move declaration or restructure
    log("ch03", "y =", y);
  } catch (e) {
    log("ch03", "Expected error before fix:", e.name);
  }
  let y = 10;
  log("ch03", "y after init =", y);
}

/**
 * Exercise 3:
 * Convert this function declaration to a function expression WITHOUT breaking early call.
 */
export function exercise3() {
  // TODO: make this safe even if called before assignment
  safeCall();
  function safeCall() {
    log("ch03", "safeCall works");
  }
}

/**
 * Exercise 4:
 * Implement `safeGet(obj, key)` that never throws if obj is null/undefined.
 */
export function safeGet(obj, key) {
  // TODO: implement using optional chaining or explicit checks
  return obj?.[key];
}

exercise1();
exercise2();
exercise3();
log("ch03", "safeGet:", safeGet(null, "x"), safeGet({ x: 1 }, "x"));
