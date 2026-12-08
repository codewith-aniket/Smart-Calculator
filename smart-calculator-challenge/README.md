# JavaScript Practical Challenge: Smart Calculator

Functions, Expressions & Hoisting: Function Declarations, Function Expressions,
`var` / `let` / `const`, hoisting and the Temporal Dead Zone (TDZ).

## How to run

Requires [Node.js](https://nodejs.org). Open this folder in VS Code, open the terminal, then:

```bash
node step1-function-declarations.js
node step2-function-expressions.js
node step3-var-let-const.js
node step4-hoisting-tdz.js
node step5-smart-calculator.js
```

Or with npm: `npm run step1` ... `npm run step5`, or `npm run all` for everything.

## Files

| File | Purpose |
|---|---|
| `step1-function-declarations.js` | Four function declarations called before they are declared |
| `step2-function-expressions.js` | Same functions as `const` expressions, with the error observed |
| `step3-var-let-const.js` | Redeclaring, reassigning and comparing `var` / `let` / `const` |
| `step4-hoisting-tdz.js` | Experiments A, B, C (hoisting and TDZ) |
| `step5-smart-calculator.js` | Final calculator meeting all 9 requirements |
| `README.md` | Predictions, observed outputs, comparison table, concept check |

---

## Step 1: Function Declarations

**Prediction:** The calls work even though they come before the declarations.

**Observed output (a = 20, b = 10):**
```
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
```

**Why it works:** Before any code runs, the engine registers every function
declaration in memory with its name and its full body. By the time the first
line executes, `add`, `subtract`, `multiply` and `divide` already exist.
Yes, function declarations are fully hoisted.

---

## Step 2: Function Expressions

**Prediction:** Calling a `const` function expression before its line throws a `ReferenceError`.

**Observed output (calls before initialization):**
```
add      -> ReferenceError: Cannot access 'add' before initialization
subtract -> ReferenceError: Cannot access 'subtract' before initialization
multiply -> ReferenceError: Cannot access 'multiply' before initialization
divide   -> ReferenceError: Cannot access 'divide' before initialization
```

**After moving the calls below the initialization:** all four work and print
30, 10, 200 and 2.

**Bonus:** with `var bonusAdd = function...`, calling it early gives
`TypeError: bonusAdd is not a function`, because the variable exists but is `undefined`.

**Why it differs from Step 1:** In a function expression, `add` is a
variable, and the function is only a value assigned when execution reaches that
line. The variable name is hoisted, but the value is not. Because `add` is
declared with `const`, it is in the Temporal Dead Zone from the start of the scope
until its declaration line runs. Reading it in that window throws a `ReferenceError`.

---

## Step 3: `var`, `let` and `const`

**Values:** `result1 = 30`, `result2 = 10`, `result3 = 200`.

**Observed results**

| Operation | `var` | `let` | `const` |
|---|---|---|---|
| Redeclare in same scope | Allowed | `SyntaxError: Identifier 'r' has already been declared` | `SyntaxError: Identifier 'r' has already been declared` |
| Reassign | Allowed | Allowed | `TypeError: Assignment to constant variable.` |
| Access before initialization | `undefined` | `ReferenceError` | `ReferenceError` |

Note: redeclaring `let`/`const` is a `SyntaxError` detected before the code runs,
which would stop the whole file. The script tests it with `new Function()` so each
case can be observed safely.

**Comparison table**

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Can be redeclared in same scope | Yes | No | No |
| Can be reassigned | Yes | Yes | No |
| Accessible before initialization | Yes, gives `undefined` | No, `ReferenceError` (TDZ) | No, `ReferenceError` (TDZ) |
| Hoisted | Yes, initialised as `undefined` | Yes, but uninitialised (TDZ) | Yes, but uninitialised (TDZ) |
| Scope | Function | Block | Block |

---

## Step 4: Hoisting & TDZ

| Experiment | Prediction | Observed |
|---|---|---|
| A: `var x` | `undefined` | `undefined` |
| B: `let y` | ReferenceError | `ReferenceError: Cannot access 'y' before initialization` |
| C: `const z` | ReferenceError | `ReferenceError: Cannot access 'z' before initialization` |

- **Prints `undefined`:** Experiment A (`var`).
- **Throw `ReferenceError`:** Experiments B and C (`let`, `const`).
- **Role of the TDZ:** `let` and `const` are hoisted but left uninitialised. The span from
  the start of the scope to the declaration line is the TDZ, and any access there throws.
  It catches use-before-define bugs early.
- **`var` vs `let`/`const`:** `var` is hoisted and automatically initialised to `undefined`,
  so early reads are legal. `let`/`const` stay uninitialised until their declaration runs.

---

## Step 5: Final Smart Calculator

**Output (20 and 10):**
```
Calculator: Smart Calculator
First Number: 20
Second Number: 10
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
```

**Division by zero test (second number = 0):**
```
Division: Error: Division by zero is not allowed
```

**Requirement checklist**

| # | Requirement | Where |
|---|---|---|
| 1 | One function declaration for addition | `function add` |
| 2 | Function expressions with `const` for the rest | `subtract`, `multiply`, `divide` |
| 3 | Two input numbers with `let` | `firstNumber`, `secondNumber` |
| 4 | Calculator name with `const` | `calculatorName` |
| 5 | At least one result with `var` | `additionResult` |
| 6 | Call addition before its declaration | `var additionResult = add(...)` is above `function add` |
| 7 | Call expressions only after initialization | calls placed after the `const` definitions |
| 8 | Clear labels | `console.log("Addition:", ...)` etc. |
| 9 | Handle division by zero | `if (b === 0)` in `divide` |

---

## Step 6: Concept Check

**1. Difference between a Function Declaration and a Function Expression?**
A declaration (`function add(a, b) { ... }`) is a standalone statement that defines a
named function and is hoisted with its body. An expression (`const add = function(a, b) { ... }`)
creates a function as a value and assigns it to a variable. It only exists once that line runs.

**2. Why can a Function Declaration be called before its definition?**
During the creation phase the engine stores every declaration, name and body, in memory
before executing any code. The function is already available when the first line runs.

**3. Are Function Expressions hoisted?**
Only the variable is hoisted, not the function value. With `var` the variable starts as
`undefined`, so an early call gives a `TypeError` (not a function). With `let` or `const`
the variable is in the TDZ, so an early call gives a `ReferenceError`. The function itself
exists only after the assignment line runs.

**4. How does hoisting differ for `var`, `let` and `const`?**
All three are hoisted. `var` is initialised to `undefined` straight away and is
function-scoped. `let` and `const` are block-scoped and stay uninitialised (in the TDZ)
until their declaration line executes.

**5. What is the Temporal Dead Zone?**
The period between the start of a scope and the point where a `let` or `const` variable is
initialised. The variable exists but cannot be accessed, and any attempt throws a `ReferenceError`.

**6. Why does `var` return `undefined` but `let`/`const` throw?**
`var` was designed to be initialised with `undefined` at hoisting time, so reading it early
is allowed. `let`/`const` were introduced to avoid that confusing behaviour. They are
deliberately left uninitialised, so early access is treated as a bug and throws.

**7. Difference between `ReferenceError` and `TypeError`?**
A `ReferenceError` means the variable cannot be accessed or does not exist (for example
a variable in the TDZ, or one never declared). A `TypeError` means the variable exists, but
the value is the wrong type for the operation (for example calling `undefined` as a function,
or reassigning a `const`).
