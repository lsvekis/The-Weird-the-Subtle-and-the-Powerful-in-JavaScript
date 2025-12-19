import { log } from "../shared/utils/log.js";

export async function retry(fn, times) {
  let lastErr;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

retry(
  () => Promise.reject(new Error("fail")),
  3
).catch(e => log("ch10", "retry failed:", e.message));
