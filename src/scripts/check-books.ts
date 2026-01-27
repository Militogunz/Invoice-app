import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

async function checkBooks() {
  try {
    const { connectDB } = await import("../lib/connectDB");
    const { default: BookModel } = await import("../models/book.models");

    await connectDB();
    const count = await BookModel.countDocuments();
    console.log(`Total books in DB: ${count}`);
    process.exit(0);
  } catch (error) {
    console.error("Error checking books:", error);
    process.exit(1);
  }
}

checkBooks();
