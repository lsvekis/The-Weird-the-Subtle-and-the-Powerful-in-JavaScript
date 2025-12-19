import { log } from "../shared/utils/log.js";

async function fetchData() {
  log("ch11", "fetching...");
  return 42;
}

(async () => {
  const value = await fetchData();
  log("ch11", "value:", value);
})();
