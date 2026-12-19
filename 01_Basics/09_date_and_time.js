// // Dates

const currentDate = new Date();
// console.log(typeof currentDate);

// console.log(currentDate);
// console.log(currentDate.toString());
// console.log(currentDate.toDateString());
// console.log(currentDate.toLocaleDateString());
// console.log(currentDate.toLocaleString());
// console.log(currentDate.toISOString());
// console.log(currentDate.toJSON());

// const myCreatedDate = new Date(2006,2,22);
// const myCreatedDate = new Date(2006,2,22,12,30);
// const myCreatedDate = new Date("2006-03-22"); // YYYY-MM-DD (ISO format - works everywhere)
const myCreatedDate = new Date("03/22/2006"); // MM/DD/YYYY format
// console.log(myCreatedDate.toLocaleString());
// console.log(myCreatedDate.toLocaleDateString());
// console.log(myCreatedDate.getDate());
// console.log(myCreatedDate.getMonth() + 1);

//Timestamps

const myTimeStamps = Date.now();
console.log(myTimeStamps); // in milliseconds
console.log(myCreatedDate.getTime()); // in milliseconds
console.log(Math.floor(Date.now() / 1000)); // in seconds
