// arrays
//JavaScript arrays are resizable and can contain a mix of different data types.
myArray = [0, 1, 2, 3, 4, 5];
programmingLanguages = ["c", "c++", "java", "python", "javascript"];
// console.log(myArray[1]);

// console.log(typeof myArray);
// console.log(Array.isArray(myArray));

//methods
// myArray.push(6);
// myArray.pop();
// myArray.unshift(9);
// myArray.shift();
// console.log(myArray.includes(9));
// console.log(programmingLanguages.includes("python")); //returns true or false
// console.log(programmingLanguages.indexOf("python")); // returns -1 if not in availabe else the index num

// const newArray = myArray.join();
// console.log(myArray);
// console.log(newArray); //returns in string
// console.log(typeof newArray);

//slice and splice
console.log("A ", myArray);

const myn1 = myArray.slice(1, 3);

console.log(myn1);
console.log("B ", myArray);

const myn2 = myArray.splice(1, 3);
console.log("C ", myArray);
console.log(myn2);

// slice(start, end) = Copy & Paste (keeps original safe), splice(start, count) = Cut & Paste (removes from original).
