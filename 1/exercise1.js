// 1. Start with a predefined list of customer orders
let orders = ["Pizza", "Salad", "Drinks"];

// 2. Add a new order to the existing list
orders.push("Ice Cream");
orders.push("Pasta");

// 3. Remove a specific order from the list
// In this case, we're not removing any, but here's how you would:
orders = orders.filter(order => order !== "Salad"); // to remove "Salad"

// 4. Print the updated list of orders
console.log("Order List:");
orders.forEach(order => {
  console.log(`- ${order}`);
});
