// Book table of contents
const book = {
  title: "Programming Book",
  chapters: [
    {
      title: "Chapter 1: Introduction",
      sections: ["What is Programming?", "Why Learn?"],
    },
    {
      title: "Chapter 2: Basics",
      sections: ["Variables", "Loops", "Functions"],
    },
    {
      title: "Chapter 3: Advanced",
      sections: ["Objects", "Classes", "Data Structures"],
    },
  ],
};

// Show book structure
console.log("Book: " + book.title);

console.log("\nTable of Contents:");

book.chapters.forEach((chapter) => {
  console.log("\n" + chapter.title);
  chapter.sections.forEach((section) => {
    console.log("  - " + section);
  });
});
book.chapters.forEach((chapter) => console.log(chapter.sections.join("-")));
