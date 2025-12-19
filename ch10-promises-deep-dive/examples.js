import { log } from "../shared/utils/log.js";

function asyncTask(value, delay) {
  return new Promise(resolve => setTimeout(() => resolve(value), delay));
}

asyncTask(1, 100)
  .then(v => {
    log("ch10", "first:", v);
    return asyncTask(v + 1, 100);
  })
  .then(v => log("ch10", "second:", v));
