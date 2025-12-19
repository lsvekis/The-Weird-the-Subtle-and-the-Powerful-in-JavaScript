\
// Chapter 05 — Equality & Comparisons (==, ===, and the traps)
import { log } from "../shared/utils/log.js";

log("ch05", "=== 1) === is strict (no coercion) ===");
log("ch05", "0 === false:", 0 === false);
log("ch05", "'0' === 0:", "0" === 0);

log("ch05", "\n=== 2) == coerces (sometimes helpfully, often dangerously) ===");
log("ch05", "0 == false:", 0 == false);
log("ch05", "'' == 0:", "" == 0);
log("ch05", "'\\t\\n' == 0:", "\t\n" == 0);
log("ch05", "null == undefined:", null == undefined);
log("ch05", "null == 0:", null == 0);

log("ch05", "\n=== 3) Arrays/objects in == cause surprises ===");
log("ch05", "[] == 0:", [] == 0);
log("ch05", "[] == '':", [] == "");
log("ch05", "[1] == 1:", [1] == 1);
log("ch05", "[1,2] == '1,2':", [1,2] == "1,2");

log("ch05", "\n=== 4) NaN breaks comparisons ===");
log("ch05", "NaN == NaN:", NaN == NaN);
log("ch05", "Object.is(NaN, NaN):", Object.is(NaN, NaN));

log("ch05", "\n=== 5) Object.is for edge cases (-0, NaN) ===");
log("ch05", "Object.is(-0, 0):", Object.is(-0, 0));
log("ch05", "-0 === 0:", -0 === 0);

log("ch05", "\n=== 6) Relational comparisons coerce too ===");
log("ch05", "'2' > '10':", "2" > "10", "(string compare)");
log("ch05", "Number('2') > Number('10'):", Number("2") > Number("10"));
log("ch05", "null >= 0:", null >= 0, "(coerces null -> 0)");
log("ch05", "undefined >= 0:", undefined >= 0, "(undefined -> NaN)");
