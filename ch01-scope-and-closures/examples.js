// Chapter 01 — Scope, Lexical Environments & Closures
import { log } from "../shared/utils/log.js";

log("ch01", "=== 1) Lexical scope basics ===");

const outer = "outer";
function showScope() {
  const inner = "inner";
  log("ch01", "outer:", outer);
  log("ch01", "inner:", inner);
}
showScope();

log("ch01", "\n=== 2) var vs let/const ===");

function varIsFunctionScoped() {
  if (true) {
    var x = 123;
  }
  log("ch01", "var x still exists after block:", x);
}
varIsFunctionScoped();

function letIsBlockScoped() {
  if (true) {
    let y = 456;
    log("ch01", "let y inside block:", y);
  }
}
letIsBlockScoped();

log("ch01", "\n=== 3) Temporal Dead Zone (TDZ) ===");

function tdzDemo() {
  try {
    // eslint-disable-next-line no-use-before-define
    log("ch01", "z before declaration:", z);
  } catch (err) {
    log("ch01", "Accessing let before init =>", err.name, err.message);
  }
  let z = "now initialized";
  log("ch01", "z after declaration:", z);
}
tdzDemo();

log("ch01", "\n=== 4) Closures: state that persists ===");

function makeCounter(start = 0) {
  let value = start;
  return function increment() {
    value += 1;
    return value;
  };
}
const counterA = makeCounter();
const counterB = makeCounter(10);
log("ch01", "counterA:", counterA(), counterA(), counterA());
log("ch01", "counterB:", counterB(), counterB());

log("ch01", "\n=== 5) Loop capture bug (var) vs fix ===");

function loopBugVar() {
  const fns = [];
  for (var i = 0; i < 3; i++) fns.push(() => i);
  return fns.map(fn => fn());
}
function loopFixLet() {
  const fns = [];
  for (let i = 0; i < 3; i++) fns.push(() => i);
  return fns.map(fn => fn());
}
log("ch01", "loopBugVar:", loopBugVar());
log("ch01", "loopFixLet:", loopFixLet());

log("ch01", "\n=== 6) Closure-based encapsulation ===");

function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;
  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Deposit must be positive");
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= 0) throw new Error("Withdraw must be positive");
      if (amount > balance) throw new Error("Insufficient funds");
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}
const acct = createBankAccount(100);
log("ch01", "balance:", acct.getBalance());
log("ch01", "deposit 25:", acct.deposit(25));
log("ch01", "withdraw 50:", acct.withdraw(50));
