import { log } from "../shared/utils/log.js";

/**
 * Exercise: safeAdd for decimals
 */
export function safeAdd(a, b) {
  return Math.round((a + b) * 100) / 100;
}

log("ch25", "safeAdd(0.1,0.2):", safeAdd(0.1, 0.2));
