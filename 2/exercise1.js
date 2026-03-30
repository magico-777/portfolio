// Todo list as linked list
const todoList = {
  task: "Wake up",
  next: {
    task: "Brush teeth",
    next: {
      task: "Have breakfast",
      next: null
    }
  }
};

// Show tasks
console.log("Todo List:");
let current = todoList;
let number = 1;
while (current) {
  console.log(`${number}. ${current.task}`);
  current = current.next;
  number++;
}
