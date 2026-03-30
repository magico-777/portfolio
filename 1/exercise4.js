// 1. Start with a predefined nested dictionary (object in JavaScript)
let students = {
  "Ahmed": {"Age": 15, "Grade": "2th"},
  "Fatima": {"Age": 14, "Grade": "1th"},
  "Khalid": {"Age": 16, "Grade": "3th"}
};

// 2. Add a new student to the dictionary
students["Layla"] = {"Age": 14, "Grade": "1th"};

// 3. Print the information for all students
console.log("Student Information:");
for (let studentName in students) {
  let student = students[studentName];
  console.log(`Name: ${studentName}, Age: ${student.Age}, Grade: ${student.Grade}`);
}
