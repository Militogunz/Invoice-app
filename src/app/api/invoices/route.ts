import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import InvoiceModel from "@/models/invoice.models";
import SettingModel from "@/models/Settings.model";
import { auth } from "@/lib/auth"; // Assuming auth helper is available
import { nanoid } from "nanoid";
import mongoose from "mongoose";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const {
      items, sub_total, total, from, to, invoice_date, due_date, currency,
      notes, tax_percentage, discount, status, invoice_no,
      payment_method, delivery_status, delivery_cost, delivery_driver, delivery_notes,
      invoice_category, design_template
    } = await req.json();

    await connectDB();

    // Fetch user settings
    const userSettings = await SettingModel.findOne({ userId: session.user.id });

    // Default 'from' details (from Settings or Fallback)
    const defaultFrom = {
      name: userSettings?.businessName || "University Bookstore",
      email: userSettings?.businessEmail || "store@university.edu",
      address1: userSettings?.businessAddress || "123 Campus Dr",
      address2: "",
      address3: ""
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
      invoice_no: invoice_no || `INV-${nanoid(6).toUpperCase()}`,
      invoice_date: invoice_date ? new Date(invoice_date) : new Date(),
      due_date: due_date ? new Date(due_date) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      currency: currency || userSettings?.currency || session.user.currency || "XAF",
      status: status || "PENDING",
      invoice_category: invoice_category || "RETAIL",

      from: from || defaultFrom,
      to: to || defaultTo,

      items: items,
      sub_total: sub_total,
      total: total,
      tax_percentage: tax_percentage || 0,
      discount: discount || 0,
      notes: notes || null,

      // Wholesale / Delivery Fields
      payment_method: payment_method || null,
      delivery_status: delivery_status || "PENDING",
      delivery_cost: delivery_cost || 0,
      delivery_driver: delivery_driver || null,
      delivery_notes: delivery_notes || null,
      design_template: design_template || "clean",

      // Settings Data
      logo: userSettings?.invoiceLogo || null,
      signature: userSettings?.signature || null
    });

    return NextResponse.json(invoice, { status: 201 });
  } catch (error) {
    console.error("Error creating invoice:", error);
    return NextResponse.json({ error: "Failed to create invoice" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    await connectDB();
    const invoices = await InvoiceModel.find({}).sort({ createdAt: -1 });
    return NextResponse.json(invoices);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return NextResponse.json({ error: "Failed to fetch invoices" }, { status: 500 });
  }
}
