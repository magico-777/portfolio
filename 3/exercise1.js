function findLargest(numbers) {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
}

// Test
console.log("Largest number:", findLargest([3, 7, 2, 9, 1])); // Output: 9

x= 5 
x = 10 


let numbers = [10 , 2 , 3,6,8,49,0]

function getSmallest( values){


  let current = values[0]

  for(let i = 0 ; i < values.length;i++){                                                                                       ues.length ; i++){

    if ( values[i] < current){
      current = values[i]
    }
  }
}

  return current

}
console.log(numbers);
console.log(getSmallest(numbers));
console.log(getSmallest([2 , 5 , 10 , 13]));

getSmallest(numbers)


function countEven (x){
  let counter = 0
  for( let num in x ){ // num == x[i]
    if (num % 2 == 0 ){
      counter++
    }
  }
  return counter 
}

function count( numbers){
  let counter = 0 
for (let i = 0 ; i < numbers.length ; i++ ){
  if ( numbers[i] % 2 == 0){
    counter++
  }}
  return counter
}
count(numbers)


function findA(names){
  let result = []
for (let i = 0 ; i < names.length ; i++){
  if (names[i][0] == 'A' ||names[i][0] == 'a' ){
    result.push(names[i])
  }
}
  return result

}

let students = [
  {name: "Ahmed", age: 15},
  {name: "Sara", age: 14},
  {name: "Ali", age: 15},
  {name: "Fatima", age: 16}
  ]
  

  function findAge(dummy){

    let result = []

    for (let i = 0 ; i < dummy.length ; i++){
        if (dummy[i].age == 15){
          result.push(dummy[i].name)
        }
    }
    return result

  }

