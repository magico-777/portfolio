
// Create a graph of city connections
const cityConnections = {
  "Cairo": ["Giza", "Alexandria", "Suez"],
  "Giza": ["Cairo", "6th of October City"],
  "Alexandria": ["Cairo", "Mansoura"],
  "Suez": ["Cairo", "Ismailia"],
  "6th of October City": ["Giza", "Sheikh Zayed"],
  "Mansoura": ["Alexandria", "Damietta"],
  "Ismailia": ["Suez", "Port Said"],
  "Sheikh Zayed": ["6th of October City"],
  "Damietta": ["Mansoura"],
  "Port Said": ["Ismailia"]
};

// Show all city connections
console.log("City Connections in Egypt:");
for (let city in cityConnections) {
  console.log(`${city} connects to: ${cityConnections[city].join(", ")}`);
}
