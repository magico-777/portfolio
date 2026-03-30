function findStudentsByAge(students, age) {
    let result = [];
    for (let i = 0; i < students.length; i++) {
        if (students[i].age === age) {
            result.push(students[i].name);
        }
    }
    return result;
}

// Test
let students = [
    {name: "Ahmed", age: 15},
    {name: "Sara", age: 14},
    {name: "Ali", age: 15},
    {name: "Fatima", age: 16}
];

console.log("15-year-old students:", findStudentsByAge(students, 15));
// Output: ["Ahmed", "Ali"]
