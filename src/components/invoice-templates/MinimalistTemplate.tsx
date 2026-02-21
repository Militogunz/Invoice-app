import { format } from "date-fns"
import { Invoice, InvoiceItem } from "./types"

interface InvoiceTemplateProps {
  invoice: Invoice
}

export function MinimalistTemplate({ invoice }: InvoiceTemplateProps) {
  return (
    <div className="bg-white p-12 max-w-4xl mx-auto font-mono text-sm shadow-sm">
      <div className="border-b border-black pb-8 mb-8 flex justify-between items-end">
        <div>
          {invoice.logo ? (
            <img src={invoice.logo} alt="Logo" className="h-16 mb-4 object-contain grayscale" />
          ) : (
            <h1 className="text-xl font-bold uppercase tracking-widest mb-1">{invoice.from.name}</h1>
          )}
          {invoice.logo && <p className="text-sm font-bold uppercase tracking-widest mb-1">{invoice.from.name}</p>}
          <p className="text-gray-500">{invoice.from.email}</p>
        </div>
        <div className="text-right">
          <p className="uppercase tracking-widest text-xs text-gray-400 mb-1">Invoice No.</p>
          <p className="font-bold">{invoice.invoice_no}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-16">
        <div>
          <p className="uppercase tracking-widest text-xs text-gray-400 mb-4">Mailed To</p>
          <div className="space-y-1">
            <p className="font-bold">{invoice.to.name}</p>
            <p>{invoice.to.email}</p>
            <p>{invoice.to.address1}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="uppercase tracking-widest text-xs text-gray-400 mb-2">Date Issued</p>
            <p>{format(new Date(invoice.invoice_date), "dd.MM.yyyy")}</p>
          </div>
          <div>
            <p className="uppercase tracking-widest text-xs text-gray-400 mb-2">Date Due</p>
            <p>{format(new Date(invoice.due_date), "dd.MM.yyyy")}</p>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <table className="w-full">
          <thead>
            <tr className="border-b border-black text-left">
              <th className="py-4 font-normal uppercase text-xs tracking-widest text-gray-500 w-1/2">Description</th>
              <th className="py-4 font-normal uppercase text-xs tracking-widest text-gray-500 text-center">Qty</th>
              <th className="py-4 font-normal uppercase text-xs tracking-widest text-gray-500 text-right">Price</th>
              <th className="py-4 font-normal uppercase text-xs tracking-widest text-gray-500 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item: InvoiceItem, index: number) => (
              <tr key={index} className="border-b border-gray-100">
                <td className="py-4">{item.item_name}</td>
                <td className="py-4 text-center text-gray-400">{item.quantity}</td>
                <td className="py-4 text-right text-gray-400">{item.price.toFixed(2)}</td>
                <td className="py-4 text-right">{item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end pb-8 border-b border-black mb-8">
        <div className="w-64 space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-500">Subtotal</span>
            <span>{invoice.sub_total.toFixed(2)}</span>
          </div>
          {invoice.tax_percentage > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-500">Tax</span>
              <span>{(invoice.sub_total * invoice.tax_percentage / 100).toFixed(2)}</span>
            </div>
          )}
          {invoice.discount > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-500">Discount</span>
              <span>-{invoice.discount.toFixed(2)}</span>
            </div>
          )}
          {invoice.delivery_cost > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery</span>
              <span>{invoice.delivery_cost.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-100">
            <span>Total</span>
            <span>{invoice.currency} {invoice.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end mt-12">
        <div className="text-xs text-gray-400 uppercase tracking-widest">
          <p>{invoice.status}</p>
        </div>
        {invoice.signature?.image && (
          <div className="text-right">
            <img src={invoice.signature.image} alt="Signature" className="h-12 object-contain mb-2 ml-auto grayscale" />
            <p className="text-xs uppercase tracking-widest border-t border-black pt-1">{invoice.signature.name}</p>
          </div>
        )}
      </div>

    </div>
  )
}
