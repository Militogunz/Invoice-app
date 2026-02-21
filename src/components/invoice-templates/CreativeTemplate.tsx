import { format } from "date-fns"
import { Invoice, InvoiceItem } from "./types"

interface InvoiceTemplateProps {
  invoice: Invoice
}

export function CreativeTemplate({ invoice }: InvoiceTemplateProps) {
  return (
    <div className="bg-white shadow-xl overflow-hidden relative min-h-[800px]">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-pink-50 skew-x-12 translate-x-32 -z-0"></div>
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-purple-500 to-pink-500 z-10"></div>

      <div className="p-12 relative z-10">
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4" style={{ fontFamily: 'sans-serif' }}>INVOICE</h1>
            <div className="flex items-center gap-4">
              <span className="px-4 py-1 bg-purple-100 text-purple-700 rounded-full font-bold text-sm tracking-wide">{invoice.status}</span>
              <span className="text-gray-400 font-mono">#{invoice.invoice_no}</span>
            </div>
          </div>
          <div className="text-right">
            {invoice.logo ? (
              <img src={invoice.logo} alt="Logo" className="h-20 ml-auto mb-2 object-contain" />
            ) : (
              <h2 className="text-2xl font-bold text-gray-800">{invoice.from.name}</h2>
            )}
            {!invoice.logo && <h2 className="text-2xl font-bold text-gray-800 hidden">{invoice.from.name}</h2>} {/* Keep name accessible if needed or just show address */}
            {invoice.logo && <h2 className="text-xl font-bold text-gray-800 mt-2">{invoice.from.name}</h2>}

            <p className="text-gray-500 text-sm max-w-xs ml-auto leading-relaxed mt-2">{invoice.from.address1}, {invoice.from.address2}</p>
            <p className="text-purple-600 font-medium mt-1">{invoice.from.email}</p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-12 gap-12 mb-16">
          <div className="col-span-4 bg-white/80 p-6 rounded-2xl shadow-sm border border-purple-100 backdrop-blur-sm">
            <h3 className="text-purple-500 font-bold uppercase tracking-widest text-xs mb-6">Bill To</h3>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-gray-800">{invoice.to.name}</p>
              <p className="text-gray-500">{invoice.to.email}</p>
              <p className="text-gray-500">{invoice.to.address1}</p>
            </div>
          </div>

          <div className="col-span-8 grid grid-cols-2 gap-6">
            <div className="bg-purple-600 text-white p-6 rounded-2xl shadow-lg flex flex-col justify-center items-center text-center">
              <p className="opacity-80 text-sm font-medium uppercase tracking-wider mb-2">Total Amount</p>
              <p className="text-4xl font-bold">${invoice.total.toFixed(2)}</p>
            </div>
            <div className="space-y-4">
              <div className="bg-purple-50 p-4 rounded-xl flex justify-between items-center">
                <span className="text-purple-800 font-bold text-sm">Issue Date</span>
                <span className="text-gray-700 font-medium">{format(new Date(invoice.invoice_date), "dd MMM yyyy")}</span>
              </div>
              <div className="bg-pink-50 p-4 rounded-xl flex justify-between items-center">
                <span className="text-pink-800 font-bold text-sm">Due Date</span>
                <span className="text-gray-700 font-medium">{format(new Date(invoice.due_date), "dd MMM yyyy")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-purple-50 to-pink-50">
              <tr className="text-left text-sm font-bold text-gray-600">
                <th className="py-5 px-8">Item Description</th>
                <th className="py-5 px-8 text-center">Qty</th>
                <th className="py-5 px-8 text-right">Price</th>
                <th className="py-5 px-8 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {invoice.items.map((item: InvoiceItem, index: number) => (
                <tr key={index} className="hover:bg-purple-50/30 transition-colors">
                  <td className="py-5 px-8 font-medium text-gray-800">{item.item_name}</td>
                  <td className="py-5 px-8 text-center font-bold text-purple-600 bg-purple-50/50 rounded-lg">{item.quantity}</td>
                  <td className="py-5 px-8 text-right text-gray-600">${item.price.toFixed(2)}</td>
                  <td className="py-5 px-8 text-right font-bold text-gray-800">${item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Breakdown */}
        <div className="flex justify-end">
          <div className="w-1/3 space-y-3 text-right">
            <p className="text-gray-500 text-sm">Subtotal <span className="text-gray-800 font-bold ml-4">${invoice.sub_total.toFixed(2)}</span></p>
            {invoice.tax_percentage > 0 && <p className="text-gray-500 text-sm">Tax ({invoice.tax_percentage}%) <span className="text-gray-800 font-bold ml-4">+${(invoice.sub_total * invoice.tax_percentage / 100).toFixed(2)}</span></p>}
            {invoice.discount > 0 && <p className="text-gray-500 text-sm">Discount <span className="text-pink-500 font-bold ml-4">-${invoice.discount.toFixed(2)}</span></p>}
            {invoice.delivery_cost > 0 && <p className="text-gray-500 text-sm">Delivery <span className="text-gray-800 font-bold ml-4">+${invoice.delivery_cost.toFixed(2)}</span></p>}
          </div>
        </div>

        {/* Signature */}
        {invoice.signature?.image && (
          <div className="mt-12 flex justify-center flex-col items-center">
            <img src={invoice.signature.image} alt="Signature" className="h-20 object-contain mb-2" />
            <p className="text-purple-600 font-bold">{invoice.signature.name}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm font-medium">Thank you for your business!</p>
        </div>
      </div>
    </div>
  )
}
