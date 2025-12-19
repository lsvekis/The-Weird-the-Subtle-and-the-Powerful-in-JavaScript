import { log } from "../shared/utils/log.js";

export function safeParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

log("ch12", safeParse("{bad}"));
