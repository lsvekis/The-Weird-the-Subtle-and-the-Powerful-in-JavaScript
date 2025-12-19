import { log } from "../shared/utils/log.js";

export async function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  await delay(100);
  log("ch11", "done");
})();
