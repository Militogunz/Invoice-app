import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Invoice, InvoiceItem } from "./types"

interface InvoiceTemplateProps {
  invoice: Invoice
}

export function CleanTemplate({ invoice }: InvoiceTemplateProps) {
  return (
    <div className="bg-white p-8 md:p-12 shadow-lg rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          {invoice.logo ? (
            <img src={invoice.logo} alt="Business Logo" className="h-20 w-auto object-contain mb-4" />
          ) : (
            <h1 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h1>
          )}
          <p className="text-gray-500 font-mono">{invoice.invoice_no}</p>
        </div>
        <div className="text-right">
          <Badge className={`text-lg px-4 py-1 ${invoice.status === "PAID" ? "bg-green-500" : "bg-yellow-500"}`}>
            {invoice.status}
          </Badge>
        </div>
      </div>

      {/* Addresses */}
      <div className="grid md:grid-cols-2 gap-12 mb-12">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">From</h3>
          <div className="text-gray-900 font-medium space-y-1">
            <p className="text-lg font-bold">{invoice.from.name}</p>
            <p>{invoice.from.email}</p>
            <p>{invoice.from.address1}</p>
            {invoice.from.address2 && <p>{invoice.from.address2}</p>}
            {invoice.from.address3 && <p>{invoice.from.address3}</p>}
          </div>
        </div>
        <div className="md:text-right">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Bill To</h3>
          <div className="text-gray-900 font-medium space-y-1">
            <p className="text-lg font-bold">{invoice.to.name}</p>
            <p>{invoice.to.email}</p>
            <p>{invoice.to.address1}</p>
            {invoice.to.address2 && <p>{invoice.to.address2}</p>}
            {invoice.to.address3 && <p>{invoice.to.address3}</p>}
          </div>
        </div>
      </div>

      {/* Dates & Details */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 border-t border-b border-gray-100 py-6">
        <div>
          <span className="text-gray-500 block text-sm mb-1">Issue Date</span>
          <span className="text-gray-900 font-bold">{format(new Date(invoice.invoice_date), "MMM dd, yyyy")}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-sm mb-1">Due Date</span>
          <span className="text-gray-900 font-bold">{format(new Date(invoice.due_date), "MMM dd, yyyy")}</span>
        </div>
        <div>
          <span className="text-gray-500 block text-sm mb-1">Currency</span>
          <span className="text-gray-900 font-bold">{invoice.currency}</span>
        </div>
        <div className="md:text-right">
          <span className="text-gray-500 block text-sm mb-1">Amount Due</span>
          <span className="text-gray-900 font-bold text-xl">${invoice.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-12">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-100 text-left text-sm text-gray-500 uppercase tracking-wider">
              <th className="py-3 font-semibold">Item</th>
              <th className="py-3 font-semibold text-center">Qty</th>
              <th className="py-3 font-semibold text-right">Price</th>
              <th className="py-3 font-semibold text-right">Total</th>
            </tr>
          </thead>
          <tbody className="text-gray-900 divide-y divide-gray-100">
            {invoice.items.map((item: InvoiceItem, index: number) => (
              <tr key={index}>
                <td className="py-4 font-medium">{item.item_name}</td>
                <td className="py-4 text-center">{item.quantity}</td>
                <td className="py-4 text-right">${item.price.toFixed(2)}</td>
                <td className="py-4 text-right">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer/Totals */}
      <div className="flex justify-end">
        <div className="w-full md:w-1/3 space-y-3">
          <div className="flex justify-between text-gray-500">
            <span>Subtotal</span>
            <span>${invoice.sub_total.toFixed(2)}</span>
          </div>
          {invoice.tax_percentage > 0 && (
            <div className="flex justify-between text-gray-500">
              <span>Tax ({invoice.tax_percentage}%)</span>
              <span>+${(invoice.sub_total * invoice.tax_percentage / 100).toFixed(2)}</span>
            </div>
          )}
          {invoice.discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-${invoice.discount.toFixed(2)}</span>
            </div>
          )}
          {invoice.delivery_cost > 0 && (
            <div className="flex justify-between text-gray-500">
              <span>Delivery</span>
              <span>${invoice.delivery_cost.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-gray-900 font-bold text-2xl pt-4 border-t-2 border-gray-100">
            <span>Total</span>
            <span>${invoice.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes & Signature */}
      <div className="mt-12 pt-6 border-t border-gray-100 flex justify-between items-end">
        <div className="w-1/2">
          {invoice.notes && (
            <>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Notes</h4>
              <p className="text-gray-600 text-sm">{invoice.notes}</p>
            </>
          )}
        </div>
        {invoice.signature?.image && (
          <div className="text-center">
            <img src={invoice.signature.image} alt="Signature" className="h-16 object-contain mb-2" />
            <p className="text-sm font-medium text-gray-900 border-t border-gray-300 pt-1 min-w-[150px]">{invoice.signature.name || "Authorized Signature"}</p>
          </div>
        )}
      </div>
    </div>
  )
}
