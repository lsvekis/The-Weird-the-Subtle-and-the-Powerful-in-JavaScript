import { log } from "../shared/utils/log.js";

/**
 * Exercise: Feature detection for future JS APIs
 */
export function supports(api) {
  return api in globalThis;
}

log("ch22", "BigInt supported:", supports("BigInt"));
log("ch22", "Atomics supported:", supports("Atomics"));
