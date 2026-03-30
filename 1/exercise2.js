//& 1. Start with a predefined list of student grades

let grades = [85, 90, 78, 92, 88];
//& 2. Calculate the average of these initial grades

// 1. for
// 2. for of
// 3. foreach

// for (let i = 0; i < grades.length; i++) {
//   // sum  = sum + grades[i]
//   sum += grades[i];
// }
// let avg = sum / grades.length;
//

let sum = 0;
for (let grade of grades) {
  sum += grade;
}
let avg = sum / grades.length;

// grades.forEach((grade) => sum += grade);

//& 3. Add a new grade to the list
grades.push(91);

//& 4. Print the updated list of grades
console.log(grades);

//& 5. Print the calculated average grade
console.log(avg);
//& 6. Remove a specific grade from the list (78)

grades = grades.filter((x) => x !== 78);
//       [85 , 90 ,92 , 88]
//grades = [85, 90, 92, 88];

//& 7. Print the updated list of grades sperate with , || - || $
console.log(grades.join(","));
console.log(grades.join("-"));

function sayHi() {
  console.log("hi");
}

sayHi();

function calcAvg(array) {
  let sum = 0;
  for (let grade of array) {
    sum += grade;
  }
  return sum / grades.length;
}

let test = [10, 20, 30, 40];
calcAvg(test);

console.log();

// function calculateAverage(gradesArray) {
//   let sum = 0;
//   for (let grade of gradesArray) {
//     sum += grade;
//   }
//   return sum / gradesArray.length;
// }

// grades.push(95);

// console.log(`Student Grades: [${grades.join(", ")}]`);

// let average = calculateAverage(grades);
// console.log(`Average Grade: ${average}`);
// grades = grades.filter((grade) => grade !== 88);

// console.log(`Updated Student Grades: [${grades.join(", ")}]`);

// let studentgrades = [85, 90, 78, 92, 88, 95];

// let sum = 0;
// for (let i = 0; i < studentgrades.length; i++) {
//   sum = sum + studentgrades[i];
// }
// let avg = sum / studentgrades.length;
// console.log("average = " + avg);

// let myToDoList2 = {
//   task: "wake up",
//   next: {
//     task: "brush teeth",
//     next: {
//       task: " go to school ",
//       next: null,
//     },
//   },
// };

// let current2 = myToDoList2;

// while (current2) {
//   console.log(current2);
//   current2 = current2.next;
// }
