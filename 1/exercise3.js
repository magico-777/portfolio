// 1. Start with a predefined dictionary (object in JavaScript)
let inventory = {
  "Apple": 50,
  "Banana": 30,
  "Grapes": 20,
  "Orange": 40
};

// 2. Update the quantity of "Apple" by reducing it by 10
inventory["Apple"] -= 10;  // or: inventory.Apple = inventory.Apple - 10;

// 3. Add "Strawberry" to the inventory with a quantity of 25
inventory["Strawberry"] = 25;

// 4. Print the current inventory
console.log("Current Inventory:");
for (let product in inventory) {
  console.log(`${product}: ${inventory[product]}`);
}

// 5. Remove "Banana" from the inventory
delete inventory["Banana"];

// 6. Print the updated inventory
console.log("Updated Inventory:");
for (let product in inventory) {
  console.log(`${product}: ${inventory[product]}`);
}