"use client"

import { useState, useEffect, useRef } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Printer, CreditCard, Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"
import toast from "react-hot-toast"
import { format } from "date-fns"

interface InvoiceItem {
  item_name: string
  quantity: number
  price: number
  total: number
}

interface Invoice {
  _id: string
  invoice_no: string
  invoice_date: string
  due_date: string
  status: string
  currency: string
  from: {
    name: string
    email: string
    address1: string
    address2: string
    address3: string
  }
  to: {
    name: string
    email: string
    address1: string
    address2: string
    address3: string
  }
  items: InvoiceItem[]
  sub_total: number
  total: number

  // Wholesale Fields
  payment_method?: string
  delivery_status?: string
  delivery_cost: number
  delivery_driver?: string
  delivery_notes?: string
}

export default function InvoiceDetailPage() {
  const params = useParams()
  const invoiceRef = useRef<HTMLDivElement>(null)
  const [invoice, setInvoice] = useState<Invoice | null>(null)
  const [loading, setLoading] = useState(true)
  const [processingPayment, setProcessingPayment] = useState(false)

  // NOTE: In a real app, this should be a Server Component fetching data or use SWR/TanStack Query.
  // For simplicity keeping as Client Component to reuse state logic easily for this demo.
  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const res = await fetch(`/api/invoices/${params.id}`)
        if (!res.ok) throw new Error("Invoice not found")
        const data = await res.json()
        setInvoice(data)
      } catch (error) {
        toast.error("Could not load invoice")
      } finally {
        setLoading(false)
      }
    }
    if (params.id) fetchInvoice()
  }, [params.id])

  const handlePrint = async () => {
    if (!invoiceRef.current) return

    try {
      const canvas = await html2canvas(invoiceRef.current, { scale: 2 })
      const imgData = canvas.toDataURL("image/png")
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      })

      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
      pdf.save(`invoice-${invoice?.invoice_no || "doc"}.pdf`)
    } catch (err) {
      toast.error("Failed to generate PDF")
    }
  }

  const handlePay = async () => {
    setProcessingPayment(true)
    try {
      // Mock payment delay
      await new Promise(resolve => setTimeout(resolve, 1500))

      const res = await fetch(`/api/invoices/${params.id}/pay`, {
        method: "POST"
      })

      if (!res.ok) throw new Error("Payment failed")

      const updatedInvoice = await res.json()
      setInvoiceAttribute(updatedInvoice)
      toast.success("Payment successful!")
    } catch (error) {
      toast.error("Payment failed. Try again.")
    } finally {
      setProcessingPayment(false)
    }
  }

  // Helper to force re-render with new data (since we are not using a robust state manager here)
  const setInvoiceAttribute = (data: Invoice) => {
    setInvoice(data);
  }

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8" /></div>
  if (!invoice) return <div className="p-12 text-center">Invoice not found</div>

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6 flex justify-between items-center">
        <Link href="/dashboard">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Button>
        </Link>
        <div className="flex gap-4">
          <Button variant="outline" onClick={handlePrint} className="gap-2">
            <Printer className="h-4 w-4" /> Download PDF
          </Button>
          {invoice.status !== "PAID" && (
            <Button onClick={handlePay} disabled={processingPayment} className="gap-2">
              {processingPayment ? <Loader2 className="animate-spin h-4 w-4" /> : <CreditCard className="h-4 w-4" />}
              Pay Now
            </Button>
          )}
        </div>
      </div>

      {/* Invoice Printable Area */}
      <Card className="bg-white shadow-lg overflow-hidden" ref={invoiceRef}>
        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h1>
              <p className="text-gray-500 font-mono">{invoice.invoice_no}</p>
            </div>
            <div className="text-right">
              <Badge className={`text-lg px-4 py-1 ${invoice.status === "PAID" ? "bg-green-500 hover:bg-green-600" : "bg-yellow-500 hover:bg-yellow-600"}`}>
                {invoice.status}
              </Badge>
            </div>
          </div>

          {/* Addresses */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">From</h3>
              <div className="text-gray-900 font-medium">
                <p className="text-lg mb-1">{invoice.from.name}</p>
                <p>{invoice.from.email}</p>
                <p>{invoice.from.address1}</p>
                <p>{invoice.from.address2}</p>
                <p>{invoice.from.address3}</p>
              </div>
            </div>
            <div className="md:text-right">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Bill To</h3>
              <div className="text-gray-900 font-medium">
                <p className="text-lg mb-1">{invoice.to.name}</p>
                <p>{invoice.to.email}</p>
                <p>{invoice.to.address1}</p>
                <p>{invoice.to.address2}</p>
              </div>
            </div>
          </div>

          {/* Dates & Logistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 border-t border-b border-gray-100 py-6">
            <div>
              <span className="text-gray-500 block text-sm mb-1">Issue Date</span>
              <span className="text-gray-900 font-medium">{format(new Date(invoice.invoice_date), "MMM dd, yyyy")}</span>
            </div>
            <div>
              <span className="text-gray-500 block text-sm mb-1">Due Date</span>
              <span className="text-gray-900 font-medium">{format(new Date(invoice.due_date), "MMM dd, yyyy")}</span>
            </div>

            {/* Payment Method */}
            <div>
              <span className="text-gray-500 block text-sm mb-1">Payment Method</span>
              <span className="text-gray-900 font-medium">{invoice.payment_method?.replace("_", " ") || "N/A"}</span>
            </div>

            {/* Delivery Status */}
            <div className="md:text-right">
              <span className="text-gray-500 block text-sm mb-1">Delivery</span>
              <Badge variant="outline" className={`${invoice.delivery_status === 'DELIVERED' ? 'text-green-600 border-green-600' : 'text-blue-600 border-blue-600'}`}>
                {invoice.delivery_status || "PENDING"}
              </Badge>
            </div>
          </div>

          {/* Driver Info (if exists) */}
          {invoice.delivery_driver && (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Delivery Details</h4>
              <div className="flex gap-8">
                <div>
                  <span className="text-xs text-gray-500 block">Driver</span>
                  <span className="font-medium">{invoice.delivery_driver}</span>
                </div>
                {invoice.delivery_notes && (
                  <div>
                    <span className="text-xs text-gray-500 block">Notes</span>
                    <span className="font-medium">{invoice.delivery_notes}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Items Table */}
          <div className="mb-12">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
                  <th className="py-3 font-semibold">Item</th>
                  <th className="py-3 font-semibold text-center">Qty</th>
                  <th className="py-3 font-semibold text-right">Price</th>
                  <th className="py-3 font-semibold text-right">Total</th>
                </tr>
              </thead>
              <tbody className="text-gray-900 divide-y divide-gray-100">
                {invoice.items.map((item, index) => (
                  <tr key={index}>
                    <td className="py-4">{item.item_name}</td>
                    <td className="py-4 text-center">{item.quantity}</td>
                    <td className="py-4 text-right">${item.price.toFixed(2)}</td>
                    <td className="py-4 text-right">${item.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full md:w-1/3 space-y-3">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>${invoice.sub_total.toFixed(2)}</span>
              </div>

              {/* Delivery Cost */}
              {invoice.delivery_cost > 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>Delivery</span>
                  <span>${invoice.delivery_cost.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-900 font-bold text-xl pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>${invoice.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
