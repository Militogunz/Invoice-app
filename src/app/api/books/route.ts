import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import BookModel from "@/models/book.models";

export async function GET() {
  try {
    await connectDB();
    const books = await BookModel.find({}).sort({ createdAt: -1 });
    return NextResponse.json(books);
  } catch (error: unknown) {
    console.error("Error fetching books:", error);
    const details = (error instanceof Error) ? error.message : String(error)
    return NextResponse.json({ error: "Failed to fetch books", details }, { status: 500 });
  }
}
