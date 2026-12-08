// ============================================================
// Step 2 - Function Expressions
// ============================================================
// PREDICTION: Calling a const function expression before its line runs
// will throw: ReferenceError: Cannot access 'add' before initialization

// ---------- Part A: calling BEFORE initialization (Tasks 2 & 3) ----------
console.log("--- Part A: calls before initialization ---");

try {
  add(20, 10);
} catch (error) {
  console.log("add      ->", error.name + ":", error.message);
}
try {
  subtract(20, 10);
} catch (error) {
  console.log("subtract ->", error.name + ":", error.message);
}
try {
  multiply(20, 10);
} catch (error) {
  console.log("multiply ->", error.name + ":", error.message);
}
try {
  divide(20, 10);
} catch (error) {
  console.log("divide   ->", error.name + ":", error.message);
}

// ---------- Function Expressions (Task 1) ----------
const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  return a / b;
};

// ---------- Part B: calling AFTER initialization (Task 4) ----------
console.log("\n--- Part B: calls after initialization ---");
console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));

// ---------- Bonus: the same mistake with `var` ----------
// A var function expression gives a DIFFERENT error (TypeError).
console.log("\n--- Bonus: var function expression ---");
try {
  bonusAdd(1, 2);
} catch (error) {
  console.log("bonusAdd ->", error.name + ":", error.message);
}
var bonusAdd = function (a, b) {
  return a + b;
};

// ------------------------------------------------------------
// Task 5 - Explanation
// ------------------------------------------------------------
// In Step 1 the whole function was hoisted. Here, `add` is a VARIABLE
// declared with const, and the function is just a VALUE assigned to it
// when execution reaches that line.
//
// Is a function expression hoisted? The VARIABLE NAME is hoisted (the
// engine knows `add` exists in this scope), but the function VALUE is not.
// Because `add` is declared with const, it sits in the Temporal Dead Zone
// from the start of the scope until the line `const add = ...` runs.
// Touching it during that time throws:
//   ReferenceError: Cannot access 'add' before initialization
