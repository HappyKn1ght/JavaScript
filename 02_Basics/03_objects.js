//object literals

const userSym = Symbol("key1");
const user = {
  name: "Happy",
  "full name": "Happy Kn1ght",
  [userSym]: "key1",
  age: 18,
  email: "happy@gmail.com",
  isLoggedIn: true,
  lastLoggedIn: ["Monday", "Sunday"],
};

// console.log(user);
// console.log(user.name); //dot notation
// console.log(user["name"]); //square notation
// console.log(user["full name"]); //square notation
// console.log(user[userSym]);

user.email = "happykn1ght@gmail.com";
// console.log(user.email);

//object freeze
// Object.freeze(user);
// user.email = "happy@gmail.com";
// console.log(user);

user.greetingOne = () => console.log("Welcome, User");
user.greetingTwo = function () {
  console.log(`Welcome, ${this.name} `);
};
console.log(user.greetingOne());
console.log(user.greetingTwo());
user.greetingOne();
user.greetingTwo();

console.log(user);
