import { log } from "../shared/utils/log.js";

export function strictFn() {
  "use strict";
  return this;
}

log("ch17", strictFn());
