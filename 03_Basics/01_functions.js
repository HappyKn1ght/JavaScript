function sum(x, y) {
  return x + y;
}

console.log(sum(2, 5));

function userLoginMsg(userName = "Unknown User") {
  if (!userName) {
    return `please enter your username!`;
  }
  return `${userName} just logged in.`;
}

console.log(userLoginMsg());
console.log(userLoginMsg(""));
console.log(userLoginMsg("happy"));

//rest operator(parameter)
function calculateCartPrice(...num) {
  return num;
}
console.log(calculateCartPrice(10));
console.log(calculateCartPrice(10, 20, 30));

const user = {
  name: "happy",
  price: 9999,
};

function handleObject(anyObject) {
  console.log(`userName is ${anyObject.name} and price is ${anyObject.price}`);
}

// handleObject(user);
handleObject({
  name: "kn1ght",
  price: 999,
});

const array = [100, 200, 500, 1000];
function returnSecondValue(getArray) {
  return getArray[1];
}

// console.log(returnSecondValue(array));

// console.log(returnSecondValue([200, 400, 500]));

// Classic declaration can be overwritten silently:
function calculateTotal() {
  return 100;
}
function calculateTotal() {
  return 0;
} // Overwrote the first one!

// Function expression with `const` protects it:
const calculateTotal = function () {
  return 100;
};
// const calculateTotal = function () { return 0; }; // SyntaxError! JavaScript stops you immediately.
