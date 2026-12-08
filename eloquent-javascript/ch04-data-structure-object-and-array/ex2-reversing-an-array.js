function reverseArray(array){
    let revArray = [];
    for (let i = array.length -1; i >= 0; i--){
        revArray.push(array[i]);
    }
    return revArray;

}

function reverseArrayInPlace(array){
    for(let i = 0; i < Math.floor(array.length/2); i++){
        let old = array[i];
        array[i] = array[array.length -1 - i];
        array[array.length -1 - i] = old;

    }
    return array;
}

let myArray = ["A", "B", "C"];
console.log(reverseArray(myArray));
console.log(myArray);


let arrayValue = [1, 2, 3, 4, 5];
console.log(reverseArrayInPlace(arrayValue));
console.log(arrayValue);
