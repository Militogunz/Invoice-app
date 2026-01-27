import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import UserModel from "@/models/user.models";

export async function GET(req: Request) {
  try {
    await connectDB();
    const users = await UserModel.find({}).select("-password").sort({ createdAt: -1 });
    return NextResponse.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
