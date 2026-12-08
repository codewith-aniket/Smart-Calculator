// ============================================================
// Step 5 - Smart Calculator (final)
// ============================================================

// Req 4: calculator name stored with const
const calculatorName = "Smart Calculator";

// Req 3: the two input numbers stored with let
let firstNumber = 20;
let secondNumber = 10;

// Req 6: call the addition function BEFORE its declaration.
// Req 5: store at least one result using var.
var additionResult = add(firstNumber, secondNumber);

// Req 1: ONE Function Declaration (addition) - hoisted, so the call above works.
function add(a, b) {
  return a + b;
}

// Req 2: Function Expressions with const for the other operations.
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

// Req 9: handle division by zero.
const divide = function (a, b) {
  if (b === 0) {
    return "Error: Division by zero is not allowed";
  }
  return a / b;
};

// Req 7: function expressions are called only AFTER they are initialised.
const subtractionResult = subtract(firstNumber, secondNumber);
const multiplicationResult = multiply(firstNumber, secondNumber);
const divisionResult = divide(firstNumber, secondNumber);

// Req 8: display all results with clear labels.
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// ---------- Extra test: division by zero ----------
console.log("\n--- Extra test: second number = 0 ---");
secondNumber = 0;
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Division:", divide(firstNumber, secondNumber));
