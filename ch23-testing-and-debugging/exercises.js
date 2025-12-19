import { log } from "../shared/utils/log.js";

/**
 * Exercise: simple assertion helper
 */
export function assert(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  assert(1 + 1 === 2, "math broken");
  log("ch23", "assertion passed");
} catch (e) {
  log("ch23", "assertion failed:", e.message);
}
