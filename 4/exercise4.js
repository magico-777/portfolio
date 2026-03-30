// Bank queue simulation
const bankQueue = [];

function takeTicket(name) {
  bankQueue.push(name);
  console.log(`${name} takes ticket #${bankQueue.length}`);
}

function serveCustomer() {
  if (bankQueue.length > 0) {
    const customer = bankQueue.shift();
    console.log(`Now serving: ${customer}`);
    console.log(`Waiting: ${bankQueue.join(", ")}`);
  } else {
    console.log("No customers in line");
  }
}

// Test the bank queue

// serveCustomer();
// serveCustomer();
function takesTicket(customer) {
  bankQueue.push(customer);
  console.log(`${customer} have order ${bankQueue.length}`);
}

takesTicket("Sara");
takesTicket("Mohamed");
takesTicket("Ahmed");
takesTicket("noha");

function takeService() {
  let x = bankQueue.shift();
  console.log(` customer ${x} is on window`);
}

let charchters = ["A", "B", "C"]; // A - B - C
console.log(charchters.join("-")); // A * B * C

let stack = [];

stack.push("A"); // ['A']
stack.push("B"); // ['A' , 'B' ]
stack.push("C"); // ['A' , 'B' , 'C']
stack.push("C"); // ['A' , 'B' , 'C']
stack.push("C"); // ['A' , 'B' , 'C']
stack.push("E"); // ['A' , 'B' , 'C' , 'C' , 'C' , 'E']

let variable = stack.pop(); // ['A' , 'B' ]

console.log(stack[stack.length - 1]);

let queue = [];

queue.push("ahmed");
queue.push("aya");
queue.push("nour"); // [ 'ahmed' , 'aya', 'nour']

let first = queue.shift();
queue[0];

console.log(queue.length == 0);
