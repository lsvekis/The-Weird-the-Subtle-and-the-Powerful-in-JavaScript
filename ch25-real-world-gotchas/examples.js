import { log } from "../shared/utils/log.js";

log("ch25", "=== Floating point precision ===");
log("ch25", "0.1 + 0.2 =", 0.1 + 0.2);
log("ch25", "Use rounding or integers for money");

log("ch25", "\n=== Date pitfalls ===");
const d = new Date("2024-01-01");
log("ch25", "Date string:", d.toISOString());
