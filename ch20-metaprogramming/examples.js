import { log } from "../shared/utils/log.js";

const target = {};
const proxy = new Proxy(target, {
  get(obj, prop) {
    log("ch20", "get", prop);
    return obj[prop];
  }
});

proxy.a = 1;
log("ch20", proxy.a);
