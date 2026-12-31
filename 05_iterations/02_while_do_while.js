// while loop: Condition-first loop. Runs 0 or more times as long as the condition stays truthy.
let index = 0;
// while (index <= 10) {
//     console.log(`Value of index is ${index}`);
//     index = index + 2
// }

let myArray = ["flash", "batman", "superman"];

let arr = 0;
while (arr < myArray.length) {
  //console.log(`Value is ${myArray[arr]}`);
  arr = arr + 1;
}

let score = 11;

// do...while loop: Body-first loop. Always executes at least once before checking the condition at the bottom.
do {
  console.log(`Score is ${score}`);
  score++;
} while (score <= 10);
