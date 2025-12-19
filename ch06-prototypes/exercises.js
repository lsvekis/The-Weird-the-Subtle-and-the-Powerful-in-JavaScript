import { log } from "../shared/utils/log.js";

export function describe(obj, prop) {
  return {
    value: obj[prop],
    own: obj.hasOwnProperty(prop)
  };
}

const base = { a: 1 };
const child = Object.create(base);
child.b = 2;

log("ch06", describe(child, "a"));
log("ch06", describe(child, "b"));
