import { log } from "../shared/utils/log.js";

log("ch23", "=== Debugging tips ===");
log("ch23", "Use breakpoints, stack traces, and logging");

function buggy(x) {
  return x + y; // y is undefined
}

try {
  buggy(1);
} catch (e) {
  log("ch23", "error:", e.message);
}
