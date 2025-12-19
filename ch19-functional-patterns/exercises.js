import { log } from "../shared/utils/log.js";

export function compose(f, g) {
  return x => f(g(x));
}

const inc = x => x + 1;
const double = x => x * 2;
log("ch19", compose(double, inc)(3));
