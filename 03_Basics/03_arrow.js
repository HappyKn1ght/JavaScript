const user = {
  username: "happy",
  price: 999,

  welcomeMessage: function () {
    console.log(`${this.username} , welcome to website`);
    console.log(this);
  },
};

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "happy"
//     console.log(this.username);
// }

// chai()

// const chai = function () {
//     let username = "happy"
//     console.log(this.username);
// }

const chai = () => {
  let username = "happy";
  console.log(this);
};

// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )

const addTwo = (num1, num2) => ({ username: "happy" });

console.log(addTwo(3, 4));

// Function Expression:
// const add = function (a, b) {
//   return a + b;
// };

// Arrow Function (Exact same idea, shorter syntax!):
// const add = (a, b) => {
//   return a + b;  // explicit return
// };

// if there is ONLY ONE return expression
const add = (a, b) => a + b; // implicit return (can also write inside parentheses )

const createUser = (username) => ({ name: username }); //Parentheses tell JS "return this object!"
