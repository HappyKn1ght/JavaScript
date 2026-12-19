const score = 100;
console.log(score);

const balance = new Number(100);
console.log(balance);

console.log(balance.toString());
console.log(balance.toFixed(2));

const floatNum = 25.8956;
console.log(floatNum.toFixed(2));
console.log(floatNum.toPrecision(2));

const zeroNum = 10000000;
console.log(zeroNum.toLocaleString()); //US values
console.log(zeroNum.toLocaleString('en-IN')); //Indian values

//=============================Math================================
console.log(typeof Math); //object

console.log(Math.max(1,3,5,10));
console.log(Math.min(1,3,5,10));

console.log(Math.abs(-5));
console.log(Math.round(2.6));
console.log(Math.ceil(2.2));
console.log(Math.floor(2.9));

console.log(Math.random()); // between 0 to 1
console.log(Math.random()*10);
console.log((Math.random()*10) + 1);
console.log(Math.floor((Math.random()*10) + 1));

const min = 10;
const max = 20;

console.log(Math.floor((Math.random()*(max-min + 1)) + min)); //between 10 - 20



