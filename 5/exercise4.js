// Create a graph of friends
const friendGraph = {
  "Sara": ["Mohamed", "Ahmed"],
  "Mohamed": ["Sara", "Ahmed", "Sally"],
  "Ahmed": ["Sara", "Mohamed"],
  "Sally": ["Mohamed"]
};

// Show everyone's friends
console.log("Friend Connections:");
for (let person in friendGraph) {
  console.log(`${person} is friends with: ${friendGraph[person].join(", ")}`);
}
