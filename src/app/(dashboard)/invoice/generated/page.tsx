"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { formatCurrency, CurrencyCode, EXCHANGE_RATES } from "@/lib/utils"
import { Printer, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { CartItem } from "@/contexts/CartContext"

interface OrderDetails {
  id: string;
  date: string;
  items: CartItem[];
  subtotalUSD: number;
  taxUSD: number;
  totalUSD: number;
  currency: CurrencyCode;
  paymentMethod: string;
}

export default function GeneratedInvoicePage() {
  const [order, setOrder] = useState<OrderDetails | null>(null)

  useEffect(() => {
    const savedOrder = localStorage.getItem('lastOrder')
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder))
    }
  }, [])

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p>No recent order found.</p>
        <Link href="/dashboard">
          <Button>Return to Dashboard</Button>
        </Link>
      </div>
    )
  }

  // Helper to format price in the invoice's currency
  const formatInvoicePrice = (amountUSD: number) => {
    const rate = EXCHANGE_RATES[order.currency] || 1;
    const converted = amountUSD * rate;
    return formatCurrency(converted, order.currency);
  }

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'mtn': return 'MTN Mobile Money';
      case 'orange': return 'Orange Mobile Money';
      case 'card': return 'Credit Card';
      default: return method;
    }
  }

  return (
    <div className="container max-w-3xl mx-auto p-6 print:p-0 print:max-w-none">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link href="/dashboard">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Button>
        </Link>
        <Button onClick={() => window.print()} className="gap-2">
          <Printer className="h-4 w-4" /> Print / Save PDF
        </Button>
      </div>

      <div className="bg-white text-black p-8 shadow-lg border rounded-lg print:shadow-none print:border-none">
        {/* Invoice Header */}
        <div className="flex justify-between items-start mb-10 border-b pb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">INVOICE</h1>
            <p className="text-gray-500">#{order.id}</p>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold mb-1">Invoice Generator Inc.</h2>
            <p className="text-sm text-gray-500">123 Bookstore Lane</p>
            <p className="text-sm text-gray-500">Knowledge City, KC 90210</p>
            <p className="text-sm text-gray-500">support@invoicegen.com</p>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="grid grid-cols-2 gap-8 mb-10">
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">Bill To</h3>
            <p className="font-semibold">Valued Customer</p>
            <p className="text-gray-500">123 Payment Street</p>
            <p className="text-gray-500">Commerce City</p>
          </div>
          <div className="text-right">
            <h3 className="text-sm font-bold text-gray-500 uppercase mb-2">Details</h3>
            <div className="space-y-1">
              <div className="flex justify-end gap-4 text-sm">
                <span className="text-gray-500">Date:</span>
                <span className="font-medium">{new Date(order.date).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-end gap-4 text-sm">
                <span className="text-gray-500">Payment Method:</span>
                <span className="font-medium">{getPaymentMethodLabel(order.paymentMethod)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="mb-10">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-600 text-sm uppercas">Item</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-600 text-sm uppercase">Qty</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-600 text-sm uppercase">Price</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-600 text-sm uppercase">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item._id} className="border-b border-gray-100">
                  <td className="py-4 px-4">
                    <p className="font-semibold text-gray-800">{item.title}</p>
                  </td>
                  <td className="py-4 px-4 text-right text-gray-600">{item.quantity}</td>
                  <td className="py-4 px-4 text-right text-gray-600">{formatInvoicePrice(item.price)}</td>
                  <td className="py-4 px-4 text-right font-medium text-gray-900">
                    {formatInvoicePrice(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-64 space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatInvoicePrice(order.subtotalUSD)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (10%)</span>
              <span>{formatInvoicePrice(order.taxUSD)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 border-t pt-3">
              <span>Total</span>
              <span>{formatInvoicePrice(order.totalUSD)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-500 border-t pt-8">
          <p>Thank you for your business!</p>
          <p className="mt-1">Please contact support for any questions regarding this invoice.</p>
        </div>
      </div>

      <div className="mt-8 text-center print:hidden">
        <div className="inline-flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full">
          <CheckCircle className="h-4 w-4" />
          <span className="text-sm font-medium">Payment Successful</span>
        </div>
      </div>
    </div>
  )
}
