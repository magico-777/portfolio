function findANames(names) {
    let result = [];
    for (let i = 0; i < names.length; i++) {
        if (names[i][0] === 'A') {
            result.push(names[i]);
        }
    }
    return result;
}

// Test
let students = ["Ahmed", "Sara", "Ali", "Mohamed", "Amira"];
console.log("Names starting with A:", findANames(students)); 
// Output: ["Ahmed", "Ali", "Amira"]