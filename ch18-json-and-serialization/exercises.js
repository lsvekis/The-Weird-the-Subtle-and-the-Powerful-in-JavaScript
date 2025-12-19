import { log } from "../shared/utils/log.js";

export function revive(key, value) {
  if (key === "date") return new Date(value);
  return value;
}

const data = JSON.parse('{"date":"2024-01-01"}', revive);
log("ch18", data.date instanceof Date);
