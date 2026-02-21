import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import InvoiceModel from "@/models/invoice.models";
import { auth } from "@/lib/auth";

export async function GET(req: Request, { params }: { params: { id: string } | Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const resolvedParams = (params instanceof Promise) ? await params : params;
    const invoice = await InvoiceModel.findById(resolvedParams.id);

    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    // Security check: Ensure user owns the invoice (checking by email is simple but effective for this schema)
    // The schema stores "to: { email: ... }"
    if (invoice.to.email !== session.user.email) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json(invoice);
  } catch (error) {
    console.error("Error fetching invoice:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
