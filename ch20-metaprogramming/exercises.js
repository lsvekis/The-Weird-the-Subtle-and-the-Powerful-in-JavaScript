import { log } from "../shared/utils/log.js";

export function readonly(obj) {
  return new Proxy(obj, {
    set() {
      throw new Error("readonly");
    }
  });
}

const cfg = readonly({ mode: "prod" });
try {
  cfg.mode = "dev";
} catch (e) {
  log("ch20", e.message);
}
