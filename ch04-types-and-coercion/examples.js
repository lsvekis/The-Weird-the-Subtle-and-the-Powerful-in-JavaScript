\
// Chapter 04 — Types & Coercion (the weird rules you MUST know)
import { log } from "../shared/utils/log.js";

log("ch04", "=== 1) typeof weirdness ===");
log("ch04", "typeof 123 =", typeof 123);
log("ch04", "typeof 'hi' =", typeof "hi");
log("ch04", "typeof true =", typeof true);
log("ch04", "typeof undefined =", typeof undefined);
log("ch04", "typeof null =", typeof null, "(historic JS bug)");
log("ch04", "typeof [] =", typeof [], "(arrays are objects)");

log("ch04", "\n=== 2) ToString / ToNumber coercion ===");
log("ch04", "String(123) =", String(123));
log("ch04", "Number('123') =", Number("123"));
log("ch04", "Number('') =", Number(""), "(empty string -> 0)");
log("ch04", "Number('  ') =", Number("  "), "(whitespace -> 0)");
log("ch04", "Number('abc') =", Number("abc"), "(NaN)");

log("ch04", "\n=== 3) Truthy / falsy ===");
const values = [false, 0, -0, 0n, "", null, undefined, NaN, [], {}, "0", "false"];
for (const v of values) {
  log("ch04", JSON.stringify(v), "=>", Boolean(v));
}

log("ch04", "\n=== 4) + operator: numeric add or string concat ===");
log("ch04", "1 + 2 =", 1 + 2);
log("ch04", "'1' + 2 =", "1" + 2);
log("ch04", "1 + '2' =", 1 + "2");
log("ch04", "1 + 2 + '3' =", 1 + 2 + "3");
log("ch04", "'1' + 2 + 3 =", "1" + 2 + 3);

log("ch04", "\n=== 5) Objects in coercion: valueOf/toString ===");
const weird = {
  valueOf() { return 7; },
  toString() { return "seven"; }
};
log("ch04", "weird + 1 =", weird + 1);     // 8 (valueOf wins)
log("ch04", "String(weird) =", String(weird)); // "seven"

log("ch04", "\n=== 6) NaN is weird ===");
log("ch04", "NaN === NaN:", NaN === NaN);
log("ch04", "Number.isNaN(NaN):", Number.isNaN(NaN));
log("ch04", "isNaN('abc'):", isNaN("abc"), "(coerces first!)");
log("ch04", "Number.isNaN('abc'):", Number.isNaN("abc"), "(no coercion)");

log("ch04", "\n=== 7) -0 exists ===");
log("ch04", "Object.is(-0, 0):", Object.is(-0, 0));
log("ch04", "1 / 0 =", 1 / 0);
log("ch04", "1 / -0 =", 1 / -0);
