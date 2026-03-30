// Simple family tree object
const family = {
  grandparents: "Ali and Fatima",
  parents: {
    father: "Mohamed (son of Ali)",
    mother: "Sara (daughter of Ali)",
    children: [
      { name: "Ahmed", age: 25 },
      { name: "Sally", age: 22 }
    ]
  }
};

// Show family info
console.log("Family Tree:");
console.log("Grandparents: " + family.grandparents);
console.log("Parents: " + family.parents.father + " & " + family.parents.mother);
console.log("Children:");
family.parents.children.forEach(child => {
  console.log("  " + child.name + " (age: " + child.age + ")");
});
