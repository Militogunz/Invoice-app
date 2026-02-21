"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, ShoppingBag, FileText, Users, Eye } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("users");
  interface User { _id: string; firstName?: string; lastName?: string; email?: string; createdAt?: string }
  interface InvoiceSummary { _id: string; invoice_no?: string; to?: { name?: string }; invoice_date?: string; status?: string; currency?: string; total?: number }
  interface BookItem { _id: string; image?: string; title?: string; author?: string; price?: number; category?: string }

  const [users, setUsers] = useState<User[]>([]);
  const [invoices, setInvoices] = useState<InvoiceSummary[]>([]);
  const [books, setBooks] = useState<BookItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Invoice Filter State
  const [invoiceFilter, setInvoiceFilter] = useState("ALL"); // ALL, PAID, PENDING, OVERDUE

  useEffect(() => {
    fetchData(activeTab);
  }, [activeTab]);

  const fetchData = async (tab: string) => {
    setLoading(true);
    try {
      if (tab === "users") {
        const res = await fetch("/api/users");
        if (res.ok) setUsers(await res.json());
      } else if (tab === "invoices") {
        const res = await fetch("/api/invoices");
        if (res.ok) setInvoices(await res.json());
      } else if (tab === "inventory") {
        const res = await fetch("/api/books");
        if (res.ok) setBooks(await res.json());
      }
    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`/api/users/${userId}`, { method: "DELETE" });
      if (res.ok) {
        setUsers(users.filter(u => u._id !== userId));
        alert("User deleted successfully");
      } else {
        alert("Failed to delete user");
      }
    } catch (error) {
      console.error("Error deleting user", error);
    }
  };

  const filteredInvoices = invoices.filter(invoice => {
    if (invoiceFilter === "ALL") return true;
    return invoice.status === invoiceFilter;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage users, view invoices, and check inventory.</p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-4 border-b pb-2 overflow-x-auto">
        <Button
          variant={activeTab === "users" ? "default" : "ghost"}
          onClick={() => setActiveTab("users")}
          className="gap-2"
        >
          <Users size={16} /> Users
        </Button>
        <Button
          variant={activeTab === "invoices" ? "default" : "ghost"}
          onClick={() => setActiveTab("invoices")}
          className="gap-2"
        >
          <FileText size={16} /> Invoices
        </Button>
        <Button
          variant={activeTab === "inventory" ? "default" : "ghost"}
          onClick={() => setActiveTab("inventory")}
          className="gap-2"
        >
          <ShoppingBag size={16} /> Inventory
        </Button>
      </div>

      {/* Content Area */}
      <div className="min-h-[400px]">
        {loading ? (
          <div className="flex justify-center items-center h-40">Loading...</div>
        ) : (
          <>
            {/* Users Tab */}
            {activeTab === "users" && (
              <Card>
                <CardHeader>
                  <CardTitle>Users Management</CardTitle>
                  <CardDescription>View and manage registered users.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs uppercase bg-muted/50">
                        <tr>
                          <th className="px-4 py-3">Name</th>
                          <th className="px-4 py-3">Email</th>
                          <th className="px-4 py-3">Joined</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user._id} className="border-b hover:bg-muted/50 transition-colors">
                            <td className="px-4 py-3 font-medium">
                              {user.firstName} {user.lastName}
                            </td>
                            <td className="px-4 py-3">{user.email}</td>
                            <td className="px-4 py-3">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : ""}</td>
                            <td className="px-4 py-3 text-right">
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDeleteUser(user._id)}
                              >
                                <Trash2 size={14} />
                              </Button>
                            </td>
                          </tr>
                        ))}
                        {users.length === 0 && (
                          <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">No users found.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Invoices Tab */}
            {activeTab === "invoices" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Invoices</CardTitle>
                    <CardDescription>View all paid and pending invoices detailly.</CardDescription>
                  </div>
                  <div className="w-[200px]">
                    <Select value={invoiceFilter} onValueChange={setInvoiceFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Filter by Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL">All Invoices</SelectItem>
                        <SelectItem value="PAID">Paid</SelectItem>
                        <SelectItem value="PENDING">Pending</SelectItem>
                        <SelectItem value="OVERDUE">Overdue</SelectItem>
                        <SelectItem value="PARTIALLY_PAID">Partially Paid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs uppercase bg-muted/50">
                        <tr>
                          <th className="px-4 py-3">Invoice #</th>
                          <th className="px-4 py-3">Client</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Amount</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredInvoices.map((invoice) => (
                          <tr key={invoice._id} className="border-b hover:bg-muted/50 transition-colors">
                            <td className="px-4 py-3 font-medium">{invoice.invoice_no}</td>
                            <td className="px-4 py-3">{invoice.to?.name || "Unknown"}</td>
                            <td className="px-4 py-3">{invoice.invoice_date ? new Date(invoice.invoice_date).toLocaleDateString() : ""}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold 
                                ${invoice.status === 'PAID' ? 'bg-green-100 text-green-800' :
                                  invoice.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'}`}>
                                {invoice.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-medium">
                              {invoice.currency} {invoice.total?.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <Link href={`/invoices/${invoice._id}`}>
                                <Button variant="outline" size="sm">
                                  <Eye size={14} className="mr-1" /> View
                                </Button>
                              </Link>
                            </td>
                          </tr>
                        ))}
                        {filteredInvoices.length === 0 && (
                          <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No invoices found.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Inventory Tab */}
            {activeTab === "inventory" && (
              <Card>
                <CardHeader>
                  <CardTitle>Company Inventory</CardTitle>
                  <CardDescription>View current stock and book details.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {books.map((book) => (
                      <div key={book._id} className="flex flex-col border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="aspect-[2/3] w-full bg-muted mb-4 rounded overflow-hidden relative">
                          {/* Using img for simplicity as passing absolute URL to Image might fail if domain not configured */}
                          <img
                            src={book.image}
                            alt={book.title}
                            className="object-cover w-full h-full"
                            onError={(e) => (e.currentTarget.src = "/placeholder-book.png")}
                          />
                        </div>
                        <h3 className="font-semibold text-lg line-clamp-1">{book.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <span className="font-bold text-primary">
                            {book.price?.toLocaleString()} XAF
                          </span>
                          <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                            {book.category}
                          </span>
                        </div>
                      </div>
                    ))}
                    {books.length === 0 && (
                      <div className="col-span-full text-center py-10 text-muted-foreground">No inventory items found.</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
