/*
    Print numbers 1 to 100.
  - Divisible by 3 -> "Fizz"
  - Divisible by 5 -> "Buzz"
  - Divisible by both -> "FizzBuzz"
*/

for (let n = 1; n <= 100; n++) {

  if (n % 3 === 0 && n % 5 === 0) {
    console.log('FizzBuzz');
  } else if (n % 3 === 0) {
    console.log('Fizz');
  } else if (n % 5 === 0) {
    console.log('Buzz');
  } else {
    console.log(n);
  }
}

/*
author solution-
for (let n = 1; n <= 100; n++) {
  let output = "";
  if (n % 3 == 0) output += "Fizz";
  if (n % 5 == 0) output += "Buzz";
  console.log(output || n);
}
*/

