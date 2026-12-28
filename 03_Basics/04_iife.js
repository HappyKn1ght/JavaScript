// (IIFE) Immediately Invoked Function Expression
// Named IIFE (classic function)
(function connectDB() {
  console.log("Database connected - 1");
})();

// Arrow Function IIFE (modern one-liner / anonymous)
(() => {
  console.log("Database connected - 2");
})();

// const Arrow IIFE
const x = (() => {
  return 10;
})();
// IIFE with parameter
((userName) => {
  console.log(`Database connected by ${userName}`);
})("happy");

/*
NOTE: Always put a semicolon ; before or after an IIFE! If two IIFEs sit back-to-back without ; JavaScript gets confused and tries to call the result of the first IIFE as a function.
*/
