import { log } from "../shared/utils/log.js";

"use strict";

try {
  undeclared = 10;
} catch (e) {
  log("ch17", "strict error:", e.message);
}
