// Stack to store viewed photos
let photoStack = [];

console.log("=== Photo Viewer ===");

// View photos
photoStack.push("photo1.jpg");
console.log("Viewing:", photoStack[photoStack.length - 1]);

photoStack.push("photo2.jpg");
console.log("Viewing:", photoStack[photoStack.length - 1]);

photoStack.push("photo3.jpg");
console.log("Viewing:", photoStack[photoStack.length - 1]);

photoStack.push("photo4.jpg");
console.log("Viewing:", photoStack[photoStack.length - 1]);

console.log("\n--- Going Back ---");

// Go back
photoStack.pop();
console.log("Back to:", photoStack[photoStack.length - 1]);

photoStack.pop();
console.log("Back to:", photoStack[photoStack.length - 1]);

console.log("\n--- Viewing History ---");
console.log(photoStack); 
