import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import InvoiceModel from "@/models/invoice.models";
import { startOfMonth, subMonths, format } from "date-fns";
import mongoose from "mongoose";

export async function GET() {
  try {
    await connectDB();

    // 1. Summary Cards Data
    const totalInvoices = await InvoiceModel.estimatedDocumentCount();

    const paidStats = await InvoiceModel.aggregate([
      { $match: { status: "PAID" } },
      { $group: { _id: null, count: { $sum: 1 }, totalAmount: { $sum: "$total" } } }
    ]);

    const pendingStats = await InvoiceModel.aggregate([
      { $match: { status: "PENDING" } },
      { $group: { _id: null, count: { $sum: 1 }, totalAmount: { $sum: "$total" } } }
    ]);

    const overdueStats = await InvoiceModel.aggregate([
      {
        $match: {
          status: "PENDING",
          due_date: { $lt: new Date() }
        }
      },
      { $group: { _id: null, count: { $sum: 1 }, totalAmount: { $sum: "$total" } } }
    ]);

    // Calculate current month's earnings
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const thisMonthEarnings = await InvoiceModel.aggregate([
      {
        $match: {
          status: "PAID",
          updatedAt: { $gte: firstDayOfMonth }
        }
      },
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);


    // 2. Charts Data
    // Monthly Revenue (Last 6 Months)
    const sixMonthsAgo = subMonths(new Date(), 6);
    const monthlyRevenue = await InvoiceModel.aggregate([
      {
        $match: {
          status: "PAID",
          invoice_date: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$invoice_date" } },
          revenue: { $sum: "$total" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Status Breakdown
    const statusBreakdown = await InvoiceModel.aggregate([
      {
        $group: {
          _id: "$status",
          value: { $sum: 1 }
        }
      }
    ]);


    // 3. Recent Activity (Recent Invoices)
    const recentInvoices = await InvoiceModel.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .select("invoice_no to.name total status due_date");

    // 4. Top Clients
    const topClients = await InvoiceModel.aggregate([
      { $match: { status: "PAID" } },
      {
        $group: {
          _id: "$to.name",
          totalRevenue: { $sum: "$total" },
          count: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 5 }
    ]);

    // 5. Client Overview
    // New clients this month (unique 'to.email' or 'to.name' first seen this month) - simplified: just count invoices created this month with unique emails?
    // For simplicity, we might just track unique clients in the system.
    const uniqueClients = await InvoiceModel.distinct("to.email");


    return NextResponse.json({
      summary: {
        totalInvoices,
        totalRevenue: paidStats[0]?.totalAmount || 0,
        paidInvoices: paidStats[0]?.count || 0,
        unpaidInvoices: pendingStats[0]?.count || 0,
        unpaidAmount: pendingStats[0]?.totalAmount || 0,
        overdueinvoices: overdueStats[0]?.count || 0,
        thisMonthEarnings: thisMonthEarnings[0]?.total || 0,
        totalClients: uniqueClients.length
      },
      charts: {
        monthlyRevenue: monthlyRevenue.map(item => ({
          name: format(new Date(item._id + "-01"), "MMM"), // "2024-01" -> "Jan"
          total: item.revenue
        })),
        statusBreakdown: statusBreakdown.map(item => ({
          name: item._id,
          value: item.value
        }))
      },
      recentActivity: recentInvoices,
      topClients
    });

  } catch (error: unknown) {
    console.error("Dashboard Stats Error:", error);
    return NextResponse.json({ error: "Failed to fetch dashboard stats" }, { status: 500 });
  }
}
