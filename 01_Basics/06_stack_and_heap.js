/* Memory type -
         1). Stack (primitive) - copy given
         2). Heap  (non-primitive) - reference given
*/

let userName = "Happy";
let anotherUserName = userName;
anotherUserName = "kn1gh";

console.log(userName);
console.log(anotherUserName);
console.log(userName===anotherUserName);


let userOne = {
    userId: 47,
    userName: "Happy",
    userEmail: "HappyKn1ght@gmail.com"
}

let userTwo = userOne;
userTwo.userName = "HappyKn1ght"
console.log(userOne);
console.log(userTwo);

console.log(userOne === userTwo);

