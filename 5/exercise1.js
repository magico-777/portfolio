// Online store categories
// const categories = {
//   Electronics: ["Phones", "Laptops", "TVs"],
//   Clothing: ["Men", "Women", "Kids"],
//   Home: ["Furniture", "Kitchen", "Decor"],
// };

// Show all categories
// console.log("Store Categories:");
// for (let category in categories) {
//   console.log(category + ": " + categories[category].join(", "));
// }

let categories = {
  Electronics: ["Phones", "Laptops", "TVs"],
  clothing: ["Men", "Women", "Kids"],
  Home: ["Furniture", "Kitchen", "Decor"],
};

for (let category in categories) {
  console.log(` ${category} : ${categories[category].join("-")}  `);
}

let Book = {
  title: "My Book",
  chapters: [
    {
      title: " ch1",
      section: [1, 2, 3],
    },
    {
      title: " ch2",
      section: [1, 2, 3],
    },
    {
      title: " ch3",
      section: [1, 2, 3],
    },
  ],
};

for (let chapter of Book.chapters) {
  console.log(chapter.title + "\n", chapter.section.join("\n"));
}
