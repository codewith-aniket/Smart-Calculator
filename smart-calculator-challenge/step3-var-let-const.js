// ============================================================
// Step 3 - Experiment with var, let and const
// ============================================================
const add = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

// ---------- Task 1: print all three ----------
console.log("--- Task 1: values ---");
console.log("result1 (var)  :", result1);
console.log("result2 (let)  :", result2);
console.log("result3 (const):", result3);

// ---------- Task 2: redeclaring in the same scope ----------
// A redeclaration of let/const is a SyntaxError found when the code is
// parsed, which would stop this whole file from running. To observe each
// case safely, each snippet is compiled separately with new Function().
console.log("\n--- Task 2: redeclaration in the same scope ---");

function tryCode(label, code) {
  try {
    new Function(code)();
    console.log(label.padEnd(24), "-> allowed");
  } catch (error) {
    console.log(label.padEnd(24), "->", error.name + ":", error.message);
  }
}

tryCode("var  redeclare", "var r = 1; var r = 2;");
tryCode("let  redeclare", "let r = 1; let r = 2;");
tryCode("const redeclare", "const r = 1; const r = 2;");

// ---------- Task 3: reassigning ----------
console.log("\n--- Task 3: reassignment ---");

try {
  result1 = 999;
  console.log("var   reassign          -> allowed, now", result1);
} catch (error) {
  console.log("var   reassign          ->", error.name + ":", error.message);
}

try {
  result2 = 999;
  console.log("let   reassign          -> allowed, now", result2);
} catch (error) {
  console.log("let   reassign          ->", error.name + ":", error.message);
}

try {
  result3 = 999;
  console.log("const reassign          -> allowed, now", result3);
} catch (error) {
  console.log("const reassign          ->", error.name + ":", error.message);
}

// ---------- Task 4 & 5: access before initialization + hoisting ----------
console.log("\n--- Access before initialization ---");
tryCode("var  access before init", "console.log(a); var a = 1;");
tryCode("let  access before init", "console.log(b); let b = 1;");
tryCode("const access before init", "console.log(c); const c = 1;");

// ---------- Task 5: comparison table ----------
console.log("\n--- Comparison table ---");
console.table([
  { keyword: "var",   redeclare: "Yes", reassign: "Yes", "access before init": "undefined",      hoisted: "Yes (initialised as undefined)" },
  { keyword: "let",   redeclare: "No",  reassign: "Yes", "access before init": "ReferenceError", hoisted: "Yes (but in TDZ)" },
  { keyword: "const", redeclare: "No",  reassign: "No",  "access before init": "ReferenceError", hoisted: "Yes (but in TDZ)" },
]);
