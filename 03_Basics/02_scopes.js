// var c = 300
//var ignores block scope and leaks out
// Always use const/let so variables stay safely trapped inside their { } block.
let a = 300; //global scope
if (true) {
  let a = 10; //block scope
  const b = 20;
  // console.log("INNER: ", a);
}

// console.log(a);
// console.log(b);
// console.log(c);

//nested scopes
function one() {
  //parents
  const userName = "Happy";

  function two() {
    //child
    const userPassword = "12345678";
    console.log(
      `User credentials\nName: ${userName}\nPassword: ${userPassword}`,
    );
  }
  // console.log("userPassword: ", userPassword);
  two();
}
one();

// Function Declaration
console.log(greetUser1("happy"));

function greetUser1(name) {
  return `Hello, ${name}!`;
}

// Function Expression (storing a function inside a variable)
console.log(greetUser2("happy"));
const greetUser2 = function (name) {
  return `Hello, ${name}!`;
};
