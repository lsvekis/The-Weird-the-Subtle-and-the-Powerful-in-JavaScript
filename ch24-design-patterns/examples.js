import { log } from "../shared/utils/log.js";

log("ch24", "=== Module pattern ===");

const counter = (() => {
  let value = 0;
  return {
    inc() { value++; },
    get() { return value; }
  };
})();

counter.inc();
log("ch24", "counter:", counter.get());
