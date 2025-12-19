import { log } from "../shared/utils/log.js";

log("ch09", "start");

setTimeout(() => log("ch09", "timeout"), 0);

Promise.resolve().then(() => log("ch09", "promise microtask"));

log("ch09", "end");
