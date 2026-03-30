function countEven(numbers) {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}

// Test
console.log("Even numbers:", countEven([1, 2, 3, 4, 5, 6])); // Output: 3

function findcharA(x) {
  let result = [];
  for (let i = 0; i < x.length; i++) {
    if (x[i][0] == "A" || x[i][0] == "a") {
      result.push(x[i]);
    }
  }
  return result;
}

// findcharA(students);

let student = {
  name: "omar",
  age: 10,
};

let students = [
  { name: "Ahmed", age: 15 },
  { name: "Sara", age: 14 },
  { name: "Ali", age: 15 },
  { name: "Fatima", age: 16 },
];

function getStudent(students) {
  let result = [];

  for (student of students) {
    if (student.age == 15) {
      result.push(student.name);
    }
  }
  //   for (let i = 0; i < students.length; i++) {
  //     if (students[i].age == 15) {
  //       result.push(students[i].name);
  //     }
  //   }

  return result;
}
console.log(getStudent(students));
