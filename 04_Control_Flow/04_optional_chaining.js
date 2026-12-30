const user = {
  username: "Happy",
  // Notice `address` is missing!
};

// CRASH: TypeError: Cannot read properties of undefined (reading 'city')
// console.log(user.address.city);

// SAFE: Optional Chaining (`?.`) stops safely and returns `undefined` instead of crashing!
console.log(user.address?.city); // undefined (No crash!)
