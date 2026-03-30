// Browser Back Button (Stack)
let pages = [];
pages.push("Home");
pages.push("About");
pages.push("Contact");
// Go back
pages.pop();
console.log(pages);

// Photo Viewer History (Stack)
let photos = [];
photos.push("photo1.jpg");
photos.push("photo2.jpg");
photos.push("photo3.jpg");
// Go back
photos.pop();
console.log("Current photo:", photos[photos.length - 1]);

// Game Moves Undo (Stack)
let moves = [];
moves.push("Jump");
moves.push("Run");
moves.push("Shoot");
// Undo move
moves.pop();
console.log(moves);
// Hospital Waiting Room (Queue)
let patients = [];
patients.push("Patient A");
patients.push("Patient B");
patients.push("Patient C");
// Call first patient
patients.shift();
console.log(patients);

// Printer Jobs (Queue)
let printJobs = [];
printJobs.push("File1");
printJobs.push("File2");
printJobs.push("File3");
// Print first job
printJobs.shift();
console.log(printJobs);

// Bus Stop (Queue)
let busLine = [];
busLine.push("mania");
busLine.push("Assiut");
busLine.push("Qinna");
// First person boards
busLine.shift();
console.log(busLine);

let fruits = [];
fruits.push("orange");
fruits.push("orange1");
fruits.push("orange2"); // ['orange' , 'orange1' , 'orange2' ]

let value = fruits.pop();

// fruits = ['orange' , ''orange1]
fruits.pop();
// fruits = ['orange' ]

let isEmpty = fruits.length == 0;
console.log(fruits.length == 0);
console.log(isEmpty);
