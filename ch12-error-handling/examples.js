import { log } from "../shared/utils/log.js";

try {
  JSON.parse("{bad json}");
} catch (e) {
  log("ch12", "caught:", e.message);
} finally {
  log("ch12", "cleanup always runs");
}
