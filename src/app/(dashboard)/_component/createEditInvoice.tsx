"use client"

import { InvoiceSchemaZod } from "@/lib/zodSchema"
import { useState, useEffect } from "react"
import { useForm, useFieldArray, useWatch, SubmitHandler } from "react-hook-form"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, Plus, Save, Loader2 } from "lucide-react"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"

type InvoiceFormValues = z.infer<typeof InvoiceSchemaZod>

export default function CreateEditInvoice({ user }: { user?: { name?: string | null; email?: string | null } | undefined }) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isFetchingSettings, setIsFetchingSettings] = useState(true)

    const { register, control, handleSubmit, setValue, watch, formState: { errors } } = useForm<InvoiceFormValues>({
        resolver: zodResolver(InvoiceSchemaZod),
        defaultValues: {
            invoice_no: "",
            invoice_date: new Date(),
            due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            currency: "XAF",
            status: "PENDING",
            discount: 0,
            tax_percentage: 0,
            items: [{ item_name: "", quantity: 1, price: 0, total: 0 }],
            from: {
                name: "",
                email: "",
                address1: "",
                address2: "",
                address3: ""
            },
            to: {
                name: "",
                email: "",
                address1: "",
                address2: "",
                address3: ""
            },
            sub_total: 0,
            total: 0,
            payment_method: "CASH",
            delivery_status: "PENDING",
            delivery_cost: 0,
            delivery_driver: "",
            delivery_notes: "",
            design_template: "clean"
        }
    })

    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    })

    const watchItems = watch("items")
    const watchTax = watch("tax_percentage")
    const watchDiscount = watch("discount")
    const watchDeliveryCost = watch("delivery_cost")

    // Fetch settings to pre-fill "From" details
    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await fetch('/api/settings')
                if (response.ok) {
                    const data = await response.json()
                    const settings = data?.data
                    if (settings) {
                        setValue("from.name", settings.businessName || "")
                        setValue("from.email", settings.businessEmail || "")
                        setValue("from.address1", settings.businessAddress || "")
                        setValue("currency", settings.currency || "XAF")
                        // Generate a random invoice number if empty
                        setValue("invoice_no", `INV-${Math.floor(Math.random() * 100000)}`)
                    }
                }
            } catch (error) {
                console.error("Failed to fetch settings", error)
            } finally {
                setIsFetchingSettings(false)
            }
        }
        fetchSettings()
        // If a server session user was provided, prefill 'from' fields
        if (user) {
            if (user.name) setValue("from.name", user.name)
            if (user.email) setValue("from.email", user.email)
        }
    }, [setValue])

    // Calculate totals whenever items, tax, discount or delivery cost change
    useEffect(() => {
        const subTotal = watchItems.reduce((acc, item) => {
            return acc + (Number(item.quantity) * Number(item.price))
        }, 0)

        const taxAmount = (subTotal * (Number(watchTax) || 0)) / 100
        const discountAmount = Number(watchDiscount) || 0
        const deliveryCost = Number(watchDeliveryCost) || 0

        const total = subTotal + taxAmount - discountAmount + deliveryCost

        setValue("sub_total", subTotal)
        setValue("total", total)

        // Update line item totals for display (optional, but good for UX)
        watchItems.forEach((item, index) => {
            const lineTotal = Number(item.quantity) * Number(item.price)
            if (item.total !== lineTotal) {
                setValue(`items.${index}.total`, lineTotal)
            }
        })

    }, [watchItems, watchTax, watchDiscount, watchDeliveryCost, setValue])


    const onSubmit: SubmitHandler<InvoiceFormValues> = async (data) => {
        setIsLoading(true)
        try {
            const response = await fetch("/api/invoices", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })

            if (response.ok) {
                const invoice = await response.json()
                toast.success("Invoice created successfully!")
                router.push(`/invoices/${invoice._id}`)
            } else {
                toast.error("Failed to create invoice")
            }
        } catch (error) {
            console.error(error)
            toast.error("Something went wrong")
        } finally {
            setIsLoading(false)
        }
    }

    if (isFetchingSettings) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-5xl mx-auto p-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Create Invoice</h1>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Save className="mr-2 h-4 w-4" />}
                    Save Invoice
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2">
                    <CardContent className="p-6 space-y-6">
                        {/* Invoice Details */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Invoice No</Label>
                                <Input {...register("invoice_no")} placeholder="INV-001" />
                                {errors.invoice_no && <p className="text-red-500 text-xs">{errors.invoice_no.message}</p>}
                            </div>
                            <div>
                                <Label>Currency</Label>
                                <Input {...register("currency")} placeholder="USD" />
                            </div>
                            <div>
                                <Label>Date</Label>
                                <Input type="date" {...register("invoice_date", { valueAsDate: true })} />
                            </div>
                            <div>
                                <Label>Due Date</Label>
                                <Input type="date" {...register("due_date", { valueAsDate: true })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                            {/* From Section */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">From (Merchant)</h3>
                                <div className="space-y-2">
                                    <Label>Name</Label>
                                    <Input {...register("from.name")} placeholder="Your Business Name" />
                                    {errors.from?.name && <p className="text-red-500 text-xs">{errors.from.name.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input {...register("from.email")} placeholder="contact@business.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Address</Label>
                                    <Input {...register("from.address1")} placeholder="Street Address" />
                                    <Input {...register("from.address2")} placeholder="City, State" />
                                </div>
                            </div>

                            {/* To Section */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">To (Client)</h3>
                                <div className="space-y-2">
                                    <Label>Client Name</Label>
                                    <Input {...register("to.name")} placeholder="Client Name" />
                                    {errors.to?.name && <p className="text-red-500 text-xs">{errors.to.name.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label>Email</Label>
                                    <Input {...register("to.email")} placeholder="client@email.com" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Address</Label>
                                    <Input {...register("to.address1")} placeholder="Client Address" />
                                </div>
                            </div>
                        </div>

                        {/* Items Section */}
                        <div className="pt-6">
                            <h3 className="font-semibold text-lg mb-4">Items</h3>
                            <div className="space-y-4">
                                {fields.map((field, index) => (
                                    <div key={field.id} className="flex gap-4 items-end">
                                        <div className="flex-1">
                                            <Label className={index !== 0 ? "sr-only" : ""}>Item Name</Label>
                                            <Input {...register(`items.${index}.item_name`)} placeholder="Description" />
                                        </div>
                                        <div className="w-20">
                                            <Label className={index !== 0 ? "sr-only" : ""}>Qty</Label>
                                            <Input type="number" {...register(`items.${index}.quantity`, { valueAsNumber: true })} />
                                        </div>
                                        <div className="w-24">
                                            <Label className={index !== 0 ? "sr-only" : ""}>Price</Label>
                                            <Input type="number" {...register(`items.${index}.price`, { valueAsNumber: true })} />
                                        </div>
                                        <div className="w-24">
                                            <Label className={index !== 0 ? "sr-only" : ""}>Total</Label>
                                            <Input
                                                value={(watchItems[index]?.quantity || 0) * (watchItems[index]?.price || 0)}
                                                readOnly
                                                className="bg-muted"
                                            />
                                        </div>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                ))}
                                <Button type="button" variant="outline" size="sm" onClick={() => append({ item_name: "", quantity: 1, price: 0, total: 0 })}>
                                    <Plus className="h-4 w-4 mr-2" /> Add Item
                                </Button>
                            </div>
                        </div>


                        {/* Design Template Selection */}
                        <div className="pt-6 border-t mt-6">
                            <h3 className="font-semibold text-lg mb-4">Invoice Design</h3>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                {["clean", "professional", "creative", "minimalist", "modern"].map((template) => (
                                    <div key={template} className="relative">
                                        <input
                                            type="radio"
                                            value={template}
                                            {...register("design_template")}
                                            id={`template-${template}`}
                                            className="peer sr-only"
                                        />
                                        <label
                                            htmlFor={`template-${template}`}
                                            className="block p-4 bg-white border-2 border-slate-200 rounded-lg cursor-pointer hover:border-slate-300 peer-checked:border-primary peer-checked:bg-primary/5 transition-all text-center capitalize"
                                        >
                                            <span className="font-medium text-sm">{template}</span>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Wholesale / Delivery Details */}
                        <div className="pt-6 border-t mt-6">
                            <h3 className="font-semibold text-lg mb-4">Delivery & Payment</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Payment Method</Label>
                                    <select
                                        {...register("payment_method")}
                                        className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <option value="CASH">Cash</option>
                                        <option value="MTN_MONEY">MTN Mobile Money</option>
                                        <option value="ORANGE_MONEY">Orange Money</option>
                                        <option value="BANK_TRANSFER">Bank Transfer</option>
                                        <option value="CHEQUE">Cheque</option>
                                        <option value="CREDIT">Credit</option>
                                    </select>
                                </div>
                                <div>
                                    <Label>Delivery Status</Label>
                                    <select
                                        {...register("delivery_status")}
                                        className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <option value="PENDING">Pending</option>
                                        <option value="SHIPPED">Shipped</option>
                                        <option value="DELIVERED">Delivered</option>
                                        <option value="CANCELLED">Cancelled</option>
                                    </select>
                                </div>
                                <div>
                                    <Label>Delivery Driver</Label>
                                    <Input {...register("delivery_driver")} placeholder="Driver Name / ID" />
                                </div>
                                <div>
                                    <Label>Delivery Notes</Label>
                                    <Input {...register("delivery_notes")} placeholder="Special instructions..." />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Summary Card */}
                <Card className="h-fit">
                    <CardContent className="p-6 space-y-4">
                        <h3 className="font-semibold text-lg">Summary</h3>
                        <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>{watch("sub_total")?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b gap-4">
                            <span className="text-muted-foreground">Tax (%)</span>
                            <Input
                                type="number"
                                className="w-20 h-8 text-right"
                                {...register("tax_percentage", { valueAsNumber: true })}
                            />
                        </div>
                        <div className="flex justify-between items-center py-2 border-b gap-4">
                            <span className="text-muted-foreground">Discount</span>
                            <Input
                                type="number"
                                className="w-20 h-8 text-right"
                                {...register("discount", { valueAsNumber: true })}
                            />
                        </div>
                        <div className="flex justify-between items-center py-2 border-b gap-4">
                            <span className="text-muted-foreground">Delivery Cost</span>
                            <Input
                                type="number"
                                className="w-20 h-8 text-right"
                                {...register("delivery_cost", { valueAsNumber: true })}
                            />
                        </div>
                        <div className="flex justify-between py-4 font-bold text-lg">
                            <span>Total</span>
                            <span>{watch("total")?.toFixed(2)}</span>
                        </div>

                        <div className="pt-4">
                            <Label>Status</Label>
                            <select
                                {...register("status")}
                                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                <option value="PENDING">Pending</option>
                                <option value="PAID">Paid</option>
                                <option value="UNPAID">Unpaid</option>
                                <option value="PARTIALLY_PAID">Partially Paid</option>
                                <option value="OVERDUE">Overdue</option>
                                <option value="CANCEL">Cancelled</option>
                            </select>
                        </div>

                        <div className="pt-4">
                            <Label>Notes</Label>
                            <Input {...register("notes")} placeholder="Additional notes..." />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </form>
    )
}