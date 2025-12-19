import { log } from "../shared/utils/log.js";

export async function run() {
  log("ch09", "async start");
  await Promise.resolve();
  log("ch09", "after await");
}

run();
