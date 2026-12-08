// ============================================================
// Step 4 - Variable Hoisting & the Temporal Dead Zone (TDZ)
// ============================================================
// PREDICTIONS (made before running):
//   A (var)   -> prints: undefined
//   B (let)   -> ReferenceError: Cannot access 'y' before initialization
//   C (const) -> ReferenceError: Cannot access 'z' before initialization
//
// Each experiment is wrapped in its own function with try/catch so that
// an error in one does not stop the others from running.

function experimentA() {
  console.log("Experiment A - var");
  try {
    console.log(x);
    var x = 100;
  } catch (error) {
    console.log(error.name + ":", error.message);
  }
}

function experimentB() {
  console.log("\nExperiment B - let");
  try {
    console.log(y);
    let y = 200;
  } catch (error) {
    console.log(error.name + ":", error.message);
  }
}

function experimentC() {
  console.log("\nExperiment C - const");
  try {
    console.log(z);
    const z = 300;
  } catch (error) {
    console.log(error.name + ":", error.message);
  }
}

experimentA();
experimentB();
experimentC();

// ------------------------------------------------------------
// Task 2 - Which prints undefined and which throw?
// ------------------------------------------------------------
// Experiment A (var)   prints undefined.
// Experiment B (let)   throws ReferenceError.
// Experiment C (const) throws ReferenceError.
//
// Task 3 - Role of the Temporal Dead Zone
// ------------------------------------------------------------
// let and const ARE hoisted, but they are not initialised when the scope
// starts. The time between the start of the scope and the line where the
// variable is declared is the Temporal Dead Zone. Any access during that
// time throws a ReferenceError. The TDZ stops bugs caused by using a
// variable before it has been given a value.
//
// Task 4 - var vs let/const
// ------------------------------------------------------------
// var is hoisted AND automatically initialised to undefined, so reading it
// early is legal and returns undefined. let/const are hoisted but left
// uninitialised (in the TDZ), so reading them early throws an error.
