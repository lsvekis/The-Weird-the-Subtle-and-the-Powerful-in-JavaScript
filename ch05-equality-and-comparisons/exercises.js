\
// Chapter 05 — Exercises (Equality & Comparisons)
import { log } from "../shared/utils/log.js";

/**
 * Exercise 1: Write isEmpty(value)
 * Definition:
 * - true for: null, undefined, "" (after trim), [] (length 0)
 * - false for: 0, false, {}, [0], "0"
 */
export function isEmpty(value) {
  if (value == null) return true; // null or undefined
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

/**
 * Exercise 2: safeEquals(a, b)
 * - Use Object.is for edge cases, but treat -0 and 0 as equal for app logic.
 */
export function safeEquals(a, b) {
  if (Object.is(a, b)) return true;
  // Treat -0 and 0 as equal
  if (a === 0 && b === 0) return true;
  return false;
}

/**
 * Exercise 3: compareNumeric(a, b)
 * - Accepts numbers or numeric strings
 * - Returns -1, 0, 1 like sort comparator
 * - If either is not numeric, throw
 */
export function compareNumeric(a, b) {
  const na = typeof a === "number" ? a : Number(String(a).trim());
  const nb = typeof b === "number" ? b : Number(String(b).trim());
  if (Number.isNaN(na) || Number.isNaN(nb)) throw new Error("Non-numeric compare");
  return na === nb ? 0 : na < nb ? -1 : 1;
}

log("ch05", "isEmpty(null):", isEmpty(null));
log("ch05", "isEmpty('  '):", isEmpty("  "));
log("ch05", "isEmpty([]):", isEmpty([]));
log("ch05", "isEmpty(0):", isEmpty(0));
log("ch05", "safeEquals(NaN, NaN):", safeEquals(NaN, NaN));
log("ch05", "safeEquals(-0, 0):", safeEquals(-0, 0));
log("ch05", "compareNumeric('2','10'):", compareNumeric("2", "10"));
