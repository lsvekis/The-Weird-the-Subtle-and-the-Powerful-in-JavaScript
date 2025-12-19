import { log } from "../shared/utils/log.js";

const obj = { a: 1, b: undefined, c: () => {} };
log("ch18", JSON.stringify(obj));
