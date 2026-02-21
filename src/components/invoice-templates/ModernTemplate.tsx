import { format } from "date-fns"
import { Invoice, InvoiceItem } from "./types"

interface InvoiceTemplateProps {
  invoice: Invoice
}

export function ModernTemplate({ invoice }: InvoiceTemplateProps) {
  return (
    <div className="bg-white shadow-xl min-h-[900px]">
      {/* Header Bar */}
      <div className="bg-slate-900 text-white p-12 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="h-16 w-16 bg-blue-500 rounded-br-2xl rounded-tl-2xl flex items-center justify-center text-2xl font-bold overflow-hidden">
            {invoice.logo ? (
              <img src={invoice.logo} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <span>{invoice.from.name.charAt(0)}</span>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{invoice.from.name}</h1>
            <p className="text-blue-200 text-sm">{invoice.from.email}</p>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-5xl font-bold text-slate-800 opacity-20 uppercase tracking-tighter">Invoice</h2>
        </div>
      </div>

      <div className="p-12">
        {/* Info Grid */}
        <div className="grid grid-cols-3 gap-12 mb-16">
          <div className="col-span-1 space-y-1">
            <h3 className="text-blue-500 font-bold uppercase text-sm mb-4">Billed To</h3>
            <p className="text-xl font-bold text-slate-800">{invoice.to.name}</p>
            <p className="text-slate-500">{invoice.to.email}</p>
            <p className="text-slate-500">{invoice.to.address1}</p>
          </div>

          <div className="col-span-2 grid grid-cols-3 gap-8 p-6 bg-slate-50 rounded-xl">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Invoice Number</p>
              <p className="font-mono font-bold text-slate-800">{invoice.invoice_no}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Issue Date</p>
              <p className="font-bold text-slate-800">{format(new Date(invoice.invoice_date), "MMM dd, yyyy")}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Amount</p>
              <p className="font-bold text-blue-600 text-xl">${invoice.total.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mb-12">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="py-4 px-6 text-left text-sm font-bold text-slate-600 rounded-l-lg">Description</th>
                <th className="py-4 px-6 text-center text-sm font-bold text-slate-600">Qty</th>
                <th className="py-4 px-6 text-right text-sm font-bold text-slate-600">Price</th>
                <th className="py-4 px-6 text-right text-sm font-bold text-slate-600 rounded-r-lg">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {invoice.items.map((item: InvoiceItem, index: number) => (
                <tr key={index}>
                  <td className="py-4 px-6 font-medium text-slate-800">{item.item_name}</td>
                  <td className="py-4 px-6 text-center text-slate-500">{item.quantity}</td>
                  <td className="py-4 px-6 text-right text-slate-500">${item.price.toFixed(2)}</td>
                  <td className="py-4 px-6 text-right font-bold text-slate-800">${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-end mb-12">
          <div className="bg-slate-900 text-white p-8 rounded-xl w-1/3 shadow-2xl skew-y-1">
            <div className="space-y-3">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>${invoice.sub_total.toFixed(2)}</span>
              </div>
              {invoice.tax_percentage > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Tax ({invoice.tax_percentage}%)</span>
                  <span>${(invoice.sub_total * invoice.tax_percentage / 100).toFixed(2)}</span>
                </div>
              )}
              {invoice.delivery_cost > 0 && (
                <div className="flex justify-between text-slate-400">
                  <span>Delivery</span>
                  <span>${invoice.delivery_cost.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-2xl font-bold pt-4 border-t border-slate-700 mt-2">
                <span>Total</span>
                <span>${invoice.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="text-center">
          <span className={`inline-block px-6 py-2 rounded-full font-bold text-sm tracking-wide ${invoice.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            STATUS: {invoice.status}
          </span>
        </div>

        {/* Signature */}
        {invoice.signature?.image && (
          <div className="mt-12 border-t border-slate-100 pt-6 flex justify-end">
            <div className="text-center">
              <img src={invoice.signature.image} alt="Signature" className="h-16 object-contain mb-2" />
              <p className="text-slate-500 text-sm font-bold">{invoice.signature.name}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
