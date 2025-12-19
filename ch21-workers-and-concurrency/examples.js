import { log } from "../shared/utils/log.js";

log("ch21", "=== Concurrency model overview ===");
log("ch21", "JavaScript is single-threaded, but can offload work");

function heavyComputation() {
  let total = 0;
  for (let i = 0; i < 1e7; i++) total += i;
  return total;
}

log("ch21", "heavyComputation result:", heavyComputation());
