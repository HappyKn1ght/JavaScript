function range(start, end, step = start < end ? 1 : -1) {
  let arrayNum = [];
  
  if (step === 0) return [];
  else if (step > 0) {
    for (let i = start; i <= end; i += step) {
      arrayNum.push(i);
    }
  } else if (step < 0) {
    for (let i = start; i >= end; i += step) {
      arrayNum.push(i);
    }
  }
  return arrayNum;
}

/*
// another approach
function sum(arrayNum){
    let total = 0;
    for (let i = 0; i < arrayNum.length; i++){
        total += arrayNum[i];
    }
    return total;
}
*/

function sum(arrayNum) {
  let total = 0;
  for (let value of arrayNum) {
    total += value;
  }
  return total;
}


console.log(range(1,10));
console.log(range(5,2,-1));
console.log(range(5, 2, 0));
console.log(sum(range(1, 10)));
