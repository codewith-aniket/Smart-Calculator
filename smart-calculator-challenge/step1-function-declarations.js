// ============================================================
// Step 1 - Function Declarations
// ============================================================
// PREDICTION: The calls will WORK even though they appear before the
// declarations, because function declarations are hoisted completely
// (name AND body) to the top of their scope.

// Calls placed BEFORE the declarations (Task 1) with stored results (Task 2)
const sum = add(20, 10);
const difference = subtract(20, 10);
const product = multiply(20, 10);
const quotient = divide(20, 10);

// Display results (Task 3)
console.log("Addition:", sum);
console.log("Subtraction:", difference);
console.log("Multiplication:", product);
console.log("Division:", quotient);

// ----- Function Declarations -----
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// ------------------------------------------------------------
// Task 4 - Explanation
// ------------------------------------------------------------
// Before any code runs, the JavaScript engine does a "creation phase"
// for the scope. During it, every function declaration is registered
// in memory with its name AND its full body. So when line 1 executes,
// add/subtract/multiply/divide already exist and are callable.
//
// Yes, function declarations are FULLY hoisted (unlike var, which is
// hoisted only as `undefined`, and unlike let/const, which are hoisted
// but unusable until initialised).
