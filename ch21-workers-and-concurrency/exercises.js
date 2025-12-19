import { log } from "../shared/utils/log.js";

/**
 * Exercise: Chunk work to avoid blocking
 */
export async function chunkedWork(iterations, chunkSize) {
  let total = 0;
  for (let i = 0; i < iterations; i++) {
    total += i;
    if (i % chunkSize === 0) {
      await Promise.resolve(); // yield to event loop
    }
  }
  return total;
}

chunkedWork(1e6, 50000).then(r => log("ch21", "chunked result:", r));
