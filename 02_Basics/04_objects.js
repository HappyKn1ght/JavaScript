// object singleton

// const webDevPlayground = new Object(); //this is singleton object
// console.log(webDevPlayground);

//this is non-singleton(literal) object
const webDevPlayground = {
  webDevPlaygroundUser: {
    userId: "webDevUser121",
    userName: {
      //nested objects
      firstName: "Happy",
      lastName: "Kn1ght",
    },
    userEmail: "happykn1ght@gmail.com",
    userLoggedIn: false,
  },
};
// console.log(webDevPlayground);
// console.log(webDevPlayground.webDevPlaygroundUser);
// console.log(webDevPlayground.webDevPlaygroundUser.userName);
// console.log(webDevPlayground.webDevPlaygroundUser.userName.firstName);

//object methods
console.log(Object.keys(webDevPlayground.webDevPlaygroundUser));
console.log(Object.values(webDevPlayground.webDevPlaygroundUser));
console.log(Object.entries(webDevPlayground.webDevPlaygroundUser));
console.log(Object.hasOwn(webDevPlayground.webDevPlaygroundUser, "userId"));
console.log(Object.hasOwn(webDevPlayground.webDevPlaygroundUser, "age"));
console.log(Object.hasOwn(webDevPlayground.webDevPlaygroundUser, "age"));
console.log(
  webDevPlayground.webDevPlaygroundUser.hasOwnProperty("userLoggedIn"),
);

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };
const obj3 = { 5: "e", 6: "f" };

// const allObj = { obj1, obj2, obj3 };
// const allObj = Object.assign({}, obj1, obj2, obj3);
const allObj = { ...obj1, ...obj2, ...obj3 };
// console.log(allObj);

//object inside array
const users = [
  {
    id: 101,
    email: "user1@gmail.com",
  },
  {
    id: 102,
    email: "user2@gmail.com",
  },
  {
    id: 103,
    email: "user3@gmail.com",
  },
];

console.log(users[1]);
console.log(users[1].email);

//object de-structre
const user = {
  userId: "webDevUser121",
  userEmail: "happykn1ght@gmail.com",
  userLoggedIn: false,
};

// Without destructuring:
// const userId = user.userId;
// const userEmail = user.userEmail;

// With destructuring:
const { userId, userEmail: email } = user;

console.log(userId); // "webDevUser121"
console.log(email); // "happykn1ght@gmail.com"

// const { webDevPlaygroundUser: wdpUser } = webDevPlayground;
// console.log(wdpUser.userEmail);
