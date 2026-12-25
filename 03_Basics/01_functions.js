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
