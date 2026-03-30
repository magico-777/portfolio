let categories = {
  electronics: ["TV", "Phone", "Pc"], // TV -
  clothing: ["men", "woman", "kids"],
  Home: ["Furniture", "Kitchen", "Decor"],
};

let book = {
  title: "Web",
  chapters: [
    {
      title: "ch1",
      sections: [1, 2, 3],
    },
    {
      title: "ch2",
      sections: [1, 2, 3],
    },
    {
      title: "ch3",
      sections: [1, 2, 3],
    },
  ],
};
console.log(book.title);
console.log(book.chapters); // [ chapters ]
for (let x of book.chapters) {
  console.log("chapter name " + x.title + "\n" + x.sections);
}

const studentsConnection = {
  ali: ["sara"],
  farah: ["sara"],
  ahmed: ["sara"],
  nour: ["anyone"],
  sara: ["ali", "farah", "ahmed"],
};

for (let student in studentsConnection) {
  console.log(
    `${student} has connection to ${studentsConnection[student].join("=")}`
  );
}
