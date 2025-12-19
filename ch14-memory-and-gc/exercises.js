import { log } from "../shared/utils/log.js";

export function leak() {
  const big = new Array(1e6).fill("leak");
  return () => big.length;
}

const fn = leak();
log("ch14", fn());
