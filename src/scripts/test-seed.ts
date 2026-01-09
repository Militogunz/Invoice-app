console.log("Test script running");
import dotenv from "dotenv";
console.log("Dotenv imported");
dotenv.config({ path: ".env.local" });
console.log("Dotenv configured");

import mongoose from "mongoose";
console.log("Mongoose imported");
import BookModel from "../models/book.models";
console.log("BookModel imported");
import { connectDB } from "../lib/connectDB";
console.log("connectDB imported");
console.log("URI:", process.env.MONGODB_URI?.substring(0, 15));
try {
  await connectDB();
  console.log("DB Connected!");
} catch (e) {
  console.error("Connection failed:", e);
}
process.exit(0);
