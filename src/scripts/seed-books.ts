import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

console.log("Environment configured. URI present:", !!process.env.MONGODB_URI);

const books = [
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    price: 85.00,
    category: "Computer Science",
    image: "/books/algorithms.jpg"
  },
  {
    title: "Campbell Biology",
    author: "Lisa A. Urry",
    price: 120.00,
    category: "Biology",
    image: "/books/biology.jpg"
  },
  {
    title: "Calculus: Early Transcendentals",
    author: "James Stewart",
    price: 95.50,
    category: "Mathematics",
    image: "/books/calculus.jpg"
  },
  {
    title: "Organic Chemistry",
    author: "David R. Klein",
    price: 115.00,
    category: "Chemistry",
    image: "/books/chemistry.jpg"
  },
  {
    title: "Psychology",
    author: "David G. Myers",
    price: 78.00,
    category: "Psychology",
    image: "/books/psychology.jpg"
  },
  {
    title: "Principles of Economics",
    author: "N. Gregory Mankiw",
    price: 88.00,
    category: "Economics",
    image: "/books/economics.jpg"
  },
  {
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell & Peter Norvig",
    price: 110.00,
    category: "Computer Science",
    image: "/books/ai.jpg"
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 45.00,
    category: "Computer Science",
    image: "/books/clean-code.jpg"
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    price: 50.00,
    category: "Computer Science",
    image: "/books/pragmatic.jpg"
  },
  {
    title: "Physics for Scientists and Engineers",
    author: "Raymond A. Serway",
    price: 105.00,
    category: "Physics",
    image: "/books/physics.jpg"
  },
  {
    title: "Molecular Biology of the Cell",
    author: "Bruce Alberts",
    price: 130.00,
    category: "Biology",
    image: "/books/cell-biology.jpg"
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    price: 40.00,
    category: "Computer Science",
    image: "/books/data-intensive.jpg"
  }
];

async function seedBooks() {
  try {
    // Dynamic imports to ensure env vars are loaded first
    const { connectDB } = await import("../lib/connectDB");
    const { default: BookModel } = await import("../models/book.models");

    console.log("Connecting to database...");
    await connectDB();

    console.log("Clearing existing books...");
    await BookModel.deleteMany({});

    console.log("Seeding books...");
    await BookModel.insertMany(books);

    console.log("Books seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding books:", error);
    process.exit(1);
  }
}

seedBooks();
