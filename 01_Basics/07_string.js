const userId = 47;
const userName = "HappyKn1ght";

//this is called concatenate 
// console.log("hello my userId is " + userId + " and my userName is " + userName);

// this is called Template literals (String interpolation)
console.log(`hello my userId is ${userId} and my userName is ${userName}.`);

//string methods

console.log(userName.length);
console.log(userName.toUpperCase());
console.log(userName.toLowerCase());
console.log(userName.charAt(0));
console.log(userName.indexOf('H'));

const newString = userName.substring(0,5); //no negative value
console.log(newString);

const sliceString = userName.slice(-6,11); // we can use negative value
console.log(sliceString);

const userName1 = "   Happy    ";
console.log(userName1);
console.log(userName1.trim());

const newUserName = "Happy_Kn1ght";
console.log(newUserName);

console.log(newUserName.replace("1","i"));
console.log(newUserName.replace("_", ""))

console.log(newUserName.includes("_"));
console.log(newUserName.split("_"));


