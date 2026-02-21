import { format } from "date-fns"
import { Invoice, InvoiceItem } from "./types"

interface InvoiceTemplateProps {
  invoice: Invoice
}

export function ProfessionalTemplate({ invoice }: InvoiceTemplateProps) {
  return (
    <div className="bg-white shadow-lg min-h-[1000px] flex flex-col md:flex-row font-serif">
      {/* Sidebar */}
      <div className="w-full md:w-1/3 bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between">
        <div>
          {invoice.logo && (
            <img src={invoice.logo} alt="Logo" className="w-32 mb-6 object-contain" />
          )}
          <h1 className="text-4xl font-bold mb-8 tracking-tight">INVOICE</h1>

          <div className="mb-8">
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Invoice Number</p>
            <p className="text-xl font-medium">{invoice.invoice_no}</p>
          </div>

          <div className="mb-8">
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Date</p>
            <p className="text-lg">{format(new Date(invoice.invoice_date), "MMM dd, yyyy")}</p>
          </div>

          <div className="mb-8">
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Due Date</p>
            <p className="text-lg">{format(new Date(invoice.due_date), "MMM dd, yyyy")}</p>
          </div>

          <div className="mt-12">
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-4">Billed To</p>
            <p className="text-xl font-bold mb-2">{invoice.to.name}</p>
            <p className="text-slate-300 text-sm opacity-80">{invoice.to.email}</p>
            <p className="text-slate-300 text-sm opacity-80">{invoice.to.address1}</p>
            {invoice.to.address2 && <p className="text-slate-300 text-sm opacity-80">{invoice.to.address2}</p>}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700">
          <p className="text-2xl font-bold mb-2">Total Due</p>
          <p className="text-4xl font-bold text-blue-400">${invoice.total.toFixed(2)}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full md:w-2/3 p-8 md:p-12 bg-white text-slate-800">
        {/* From Header */}
        <div className="mb-16 text-right">
          <h2 className="text-2xl font-bold text-slate-900">{invoice.from.name}</h2>
          <p className="text-slate-500 text-sm">{invoice.from.email}</p>
          <p className="text-slate-500 text-sm">{invoice.from.address1}</p>
          {invoice.from.address2 && <p className="text-slate-500 text-sm">{invoice.from.address2}</p>}
        </div>

        {/* Items Table */}
        <table className="w-full mb-12">
          <thead>
            <tr className="border-b-2 border-slate-900 text-left text-sm font-bold uppercase tracking-wider text-slate-900">
              <th className="py-3">Description</th>
              <th className="py-3 text-center">Qty</th>
              <th className="py-3 text-right">Price</th>
              <th className="py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoice.items.map((item: InvoiceItem, index: number) => (
              <tr key={index}>
                <td className="py-4 font-medium text-slate-800">{item.item_name}</td>
                <td className="py-4 text-center text-slate-600">{item.quantity}</td>
                <td className="py-4 text-right text-slate-600">${item.price.toFixed(2)}</td>
                <td className="py-4 text-right font-bold text-slate-900">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Summary */}
        <div className="flex justify-end mb-12">
          <div className="w-2/3 space-y-2">
            <div className="flex justify-between border-b border-slate-100 py-2">
              <span className="font-semibold text-slate-600">Subtotal</span>
              <span className="font-bold text-slate-900">${invoice.sub_total.toFixed(2)}</span>
            </div>
            {invoice.tax_percentage > 0 && (
              <div className="flex justify-between border-b border-slate-100 py-2">
                <span className="font-semibold text-slate-600">Tax ({invoice.tax_percentage}%)</span>
                <span className="font-bold text-slate-900">${(invoice.sub_total * invoice.tax_percentage / 100).toFixed(2)}</span>
              </div>
            )}
            {invoice.discount > 0 && (
              <div className="flex justify-between border-b border-slate-100 py-2">
                <span className="font-semibold text-slate-600">Discount</span>
                <span className="font-bold text-red-600">-${invoice.discount.toFixed(2)}</span>
              </div>
            )}
            {invoice.delivery_cost > 0 && (
              <div className="flex justify-between border-b border-slate-100 py-2">
                <span className="font-semibold text-slate-600">Delivery</span>
                <span className="font-bold text-slate-900">${invoice.delivery_cost.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between py-4">
              <span className="text-xl font-bold text-slate-900">Total</span>
              <span className="text-xl font-bold text-slate-900">${invoice.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-slate-900">
            <h4 className="font-bold text-slate-900 mb-2 uppercase text-xs tracking-wider">Notes & Instructions</h4>
            <p className="text-slate-600 text-sm whitespace-pre-wrap">{invoice.notes}</p>
          </div>
        )}
        {/* Signature */}
        {invoice.signature?.image && (
          <div className="mt-16 text-right">
            <img src={invoice.signature.image} alt="Signature" className="h-16 ml-auto object-contain mb-2" />
            <p className="text-slate-900 font-bold border-t border-slate-200 inline-block pt-2 min-w-[200px] text-center">{invoice.signature.name || "Authorized Signature"}</p>
          </div>
        )}
      </div>
    </div>
  )
}
