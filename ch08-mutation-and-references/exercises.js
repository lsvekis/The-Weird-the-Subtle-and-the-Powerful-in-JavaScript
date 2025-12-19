import { log } from "../shared/utils/log.js";

export function deepFreeze(obj) {
  Object.freeze(obj);
  for (const key of Object.keys(obj)) {
    if (typeof obj[key] === "object" && obj[key] !== null && !Object.isFrozen(obj[key])) {
      deepFreeze(obj[key]);
    }
  }
  return obj;
}

const state = deepFreeze({ user: { name: "Immutable" } });
log("ch08", "frozen:", Object.isFrozen(state.user));
