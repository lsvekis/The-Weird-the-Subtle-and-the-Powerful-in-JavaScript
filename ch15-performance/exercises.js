import { log } from "../shared/utils/log.js";

export function memo(fn) {
  const cache = new Map();
  return x => cache.has(x) ? cache.get(x) : cache.set(x, fn(x)).get(x);
}

const square = memo(x => x * x);
log("ch15", square(10), square(10));
