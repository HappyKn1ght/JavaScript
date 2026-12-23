marvelHeroes = ["ironman", "spiderman", "thor"];
dc_heroes = ["batman", "flash", "superman"];

// marvelHeroes.push(dc_heroes); // .push()   -> modifies the existing array in place (returns new length)
// console.log(marvelHeroes);
// console.log(marvelHeroes[3][0]);

// using concat()
// .concat() -> does not touch originals; returns a brand-new array
allHeroes = marvelHeroes.concat(dc_heroes);
console.log(allHeroes);

//using spread operator (mostly used)
// ...spread -> does not touch originals; returns a brand-new array
allHeroesNew = [...marvelHeroes, ...dc_heroes];
console.log(allHeroesNew);

const nestedArray = [1, 2, [3, 4], [5, [6, 7]]];

const flatOnce = nestedArray.flat(); // depth = 1 (default)
const flatTwice = nestedArray.flat(2); // depth = 2
const flatAll = nestedArray.flat(Infinity); // all levels

console.log(flatOnce); // [1, 2, 3, 4, 5, [6, 7]]
console.log(flatTwice); // [1, 2, 3, 4, 5, 6, 7]
console.log(flatAll); // [1, 2, 3, 4, 5, 6, 7]

// Original stays untouched in heap memory
console.log(nestedArray); // [1, 2, [3, 4], [5, [6, 7]]]

console.log(Array.isArray("Happy"));
console.log(Array.from("Happy")); //convert into array
console.log(Array.from({ name: "happy" }));

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));
