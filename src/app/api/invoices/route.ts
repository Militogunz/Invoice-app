import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import InvoiceModel from "@/models/invoice.models";
import { auth } from "@/lib/auth"; // Assuming auth helper is available
import { nanoid } from "nanoid";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { items, sub_total, total, from, to, invoice_date, due_date, currency, notes, tax_percentage, discount, status } = await req.json();
    await connectDB();

    // Default 'from' details (University) if not provided
    const defaultFrom = {
      name: "University Bookstore",
      email: "store@university.edu",
      address1: "123 Campus Dr",
      address2: "Building A",
      address3: "City, State 12345"
    };

    // Default 'to' details (User) if not provided
    const defaultTo = {
      name: session.user.name || "Student",
      email: session.user.email,
      address1: "Student Dorm",
      address2: "",
      address3: ""
    };

    const invoice = await InvoiceModel.create({
      invoice_no: `INV-${nanoid(6).toUpperCase()}`,
      invoice_date: invoice_date ? new Date(invoice_date) : new Date(),
      due_date: due_date ? new Date(due_date) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      currency: currency || session.user.currency || "XAF",
      status: status || "PENDING",

      from: from || defaultFrom,
      to: to || defaultTo,

      items: items,
      sub_total: sub_total,
      total: total,
      tax_percentage: tax_percentage || 0,
      discount: discount || 0,
      notes: notes || null
    });

    return NextResponse.json(invoice, { status: 201 });
  } catch (error) {
    console.error("Error creating invoice:", error);
    return NextResponse.json({ error: "Failed to create invoice" }, { status: 500 });
  }
}
