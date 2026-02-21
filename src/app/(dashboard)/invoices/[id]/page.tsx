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
import { CleanTemplate } from "@/components/invoice-templates/CleanTemplate"
import { ProfessionalTemplate } from "@/components/invoice-templates/ProfessionalTemplate"
import { CreativeTemplate } from "@/components/invoice-templates/CreativeTemplate"
import { MinimalistTemplate } from "@/components/invoice-templates/MinimalistTemplate"
import { ModernTemplate } from "@/components/invoice-templates/ModernTemplate"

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
  tax_percentage: number
  discount: number

  // Wholesale Fields
  payment_method?: string
  delivery_status?: string
  delivery_cost: number
  delivery_driver?: string
  delivery_notes?: string
  design_template?: string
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
        {/* Template Rendering */}
        {(!invoice.design_template || invoice.design_template === "clean") && <CleanTemplate invoice={invoice} />}
        {invoice.design_template === "professional" && <ProfessionalTemplate invoice={invoice} />}
        {invoice.design_template === "creative" && <CreativeTemplate invoice={invoice} />}
        {invoice.design_template === "minimalist" && <MinimalistTemplate invoice={invoice} />}
        {invoice.design_template === "modern" && <ModernTemplate invoice={invoice} />}
      </Card>
    </div>
  )
}
