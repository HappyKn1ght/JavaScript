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
