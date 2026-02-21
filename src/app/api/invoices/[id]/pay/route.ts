import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import InvoiceModel from "@/models/invoice.models";
import { auth } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: { id: string } | Promise<{ id: string }> }) {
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

    if (invoice.to.email !== session.user.email) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Mock Payment Logic: Just update status
    invoice.status = "PAID";
    await invoice.save();

    return NextResponse.json(invoice);
  } catch (error) {
    console.error("Payment error:", error);
    return NextResponse.json({ error: "Payment failed" }, { status: 500 });
  }
}
