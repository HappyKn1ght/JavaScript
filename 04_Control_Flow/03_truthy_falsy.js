/*
 * ============================================================================
 * THE ONLY 6 FALSY VALUES IN JAVASCRIPT (Memorize These!)
 * ============================================================================
 * Every single value in JavaScript is Truthy, EXCEPT these 6 Falsy values:
 *
 * 1. false      -> Boolean false
 * 2. 0          -> Number zero (also includes -0 and BigInt zero 0n)
 * 3. ""         -> Empty string (Note: " " with a space inside is Truthy!)
 * 4. null       -> Intentional absence of any value
 * 5. undefined  -> Uninitialized / missing value
 * 6. NaN        -> Not a Number
 *
 * TRICKY TRUTHY VALUES (Everything else is Truthy!):
 * - Empty arrays: []
 * - Empty objects: {}
 * - Non-empty strings: "0", "false", " " (whitespace)
 * - Negative numbers: -1, -42
 * ============================================================================
 */

const userEmail = [];

if (userEmail) {
  console.log("Got user email");
} else {
  console.log("Don't have user email");
}

// if (userEmail.length === 0) {
//     console.log("Array is empty");
// }

const emptyObj = {};

if (Object.keys(emptyObj).length === 0) {
  console.log("Object is empty");
}

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 10
// val1 = null ?? 10
// val1 = undefined ?? 15
val1 = null ?? 10 ?? 20;

console.log(val1);

// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100;
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");
