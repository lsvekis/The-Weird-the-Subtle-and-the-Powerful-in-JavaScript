import { log } from "../shared/utils/log.js";

console.time("loop");
let sum = 0;
for (let i = 0; i < 1e6; i++) sum += i;
console.timeEnd("loop");
log("ch15", sum);
