let queue = [];

// Add students
queue.push("Ali");
queue.push("Sara");
queue.push("Omar");

// Remove first student
queue.shift();

// Show first student
console.log(queue[0]);

// Show queue size
console.log(queue.length);

// Check if queue is empty
console.log(queue.length === 0);
