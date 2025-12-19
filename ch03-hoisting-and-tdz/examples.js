\
// Chapter 03 — Hoisting, var vs let/const, and the Temporal Dead Zone
import { log } from "../shared/utils/log.js";

log("ch03", "=== 1) Function declarations are hoisted with bodies ===");
hoistedFn();
function hoistedFn() {
  log("ch03", "hoistedFn ran before its declaration");
}

log("ch03", "\n=== 2) var is hoisted (initialized to undefined) ===");
function varHoist() {
  log("ch03", "a before declaration =", a);
  var a = 10;
  log("ch03", "a after declaration =", a);
}
varHoist();

log("ch03", "\n=== 3) let/const are hoisted BUT in TDZ ===");
function tdz() {
  try {
    // eslint-disable-next-line no-use-before-define
    log("ch03", "b before declaration =", b);
  } catch (e) {
    log("ch03", "let TDZ:", e.name, e.message);
  }
  let b = 20;
  log("ch03", "b after =", b);

  try {
    // eslint-disable-next-line no-use-before-define
    log("ch03", "c before declaration =", c);
  } catch (e) {
    log("ch03", "const TDZ:", e.name, e.message);
  }
  const c = 30;
  log("ch03", "c after =", c);
}
tdz();

log("ch03", "\n=== 4) Function expressions: only variable name hoists ===");
function fnExprDemo() {
  try {
    notHoisted(); // notHoisted is undefined at this point
  } catch (e) {
    log("ch03", "calling var function expression early:", e.name, e.message);
  }
  var notHoisted = function () {
    log("ch03", "now it works");
  };
  notHoisted();
}
fnExprDemo();

log("ch03", "\n=== 5) Class declarations are hoisted into TDZ too ===");
function classTDZ() {
  try {
    // eslint-disable-next-line no-use-before-define
    const x = new Demo();
    log("ch03", x);
  } catch (e) {
    log("ch03", "class TDZ:", e.name, e.message);
  }
  class Demo {
    constructor() { this.ok = true; }
  }
  log("ch03", "class ok:", new Demo().ok);
}
classTDZ();

log("ch03", "\n=== 6) Weird but real: duplicate function declarations (non-strict) ===");
log("ch03", "In modules/strict this is tighter, but historically JS allowed duplicates in some scopes.");
