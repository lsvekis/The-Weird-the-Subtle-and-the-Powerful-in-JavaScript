import { log } from "../shared/utils/log.js";

let obj = { data: "alive" };
log("ch14", "created");

obj = null;
log("ch14", "eligible for GC");
