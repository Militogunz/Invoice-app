import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import UserModel from "@/models/user.models";

export async function DELETE(req: Request, { params }: { params: { id: string } | Promise<{ id: string }> }) {
  try {
    await connectDB();
    const resolvedParams = (params instanceof Promise) ? await params : params;
    const { id } = resolvedParams;
    const user = await UserModel.findByIdAndDelete(id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
