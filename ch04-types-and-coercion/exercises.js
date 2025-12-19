\
// Chapter 04 — Exercises (Types & Coercion)
import { log } from "../shared/utils/log.js";

/**
 * Exercise 1: Implement isReallyNaN(x)
 * - Should return true ONLY for actual NaN (not 'abc', not undefined)
 */
export function isReallyNaN(x) {
  // TODO: implement
  return Number.isNaN(x);
}

/**
 * Exercise 2: Normalize user input to a number safely.
 * - Returns a number OR null if it can't be parsed cleanly
 * - Accepts " 42 ", "42.5"
 * - Rejects "", "   ", "abc"
 */
export function toNumberOrNull(input) {
  const s = String(input).trim();
  if (s === "") return null;
  const n = Number(s);
  return Number.isNaN(n) ? null : n;
}

/**
 * Exercise 3: Build a truthTable(values) that returns an array of {value, truthy}
 */
export function truthTable(values) {
  return values.map(v => ({ value: v, truthy: Boolean(v) }));
}

log("ch04", "isReallyNaN(NaN):", isReallyNaN(NaN));
log("ch04", "isReallyNaN('abc'):", isReallyNaN("abc"));
log("ch04", "toNumberOrNull(' 42 '):", toNumberOrNull(" 42 "));
log("ch04", "toNumberOrNull(''):", toNumberOrNull(""));
log("ch04", "truthTable:", truthTable([0, 1, '', '0', null, [], {}]));
