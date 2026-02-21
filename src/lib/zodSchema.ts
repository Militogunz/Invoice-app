import Z, { optional, z } from "zod";

export const onboardingSchema = Z.object({
    firstName: Z.
        string()
        .min(3, { message: "first name is required" })
        .max(50, { message: "First Name max 50 characters" }),
    lastName: Z
        .string()
        .min(3, { message: "last name is required" })
        .max(50, { message: "last Name max 50 characters" }),
    currency: Z.string({ message: "Select Currency" }).optional()
});

export const InvoiceSchemaZod = Z.object({
    invoice_no: z.string({ message: "invoice no. required" }),
    invoice_date: z.date({ message: "invoice date is required" }),
    due_date: z.date({ message: "invoice due required" }),
    currency: z.string({ message: "currency is required" }),
    from: z.object({
        name: z.string().min(3, { message: "name is required" })
            .max(100, { message: "name is max 100 characters" }),
        email: z.string().email({ message: "email is required" }),
        address1: z.string({ message: "Address is required" }),
        address2: z.string().optional(),
        address3: z.string().optional()
    }),
    to: z.object({
        name: z.string().min(3, { message: "name is required" })
            .max(100, { message: "name is max 100 characters" }),
        email: z.string().email({ message: "email is required" }),
        address1: z.string({ message: "Address is required" }),
        address2: z.string().optional(),
        address3: z.string().optional()
    }),

    items: z.array(z.object({
        item_name: z.string().min(3, { message: "item name is required" }).max(100, { message: "Max character will be 100" }),
        quantity: z.number(),
        price: z.number(),
        total: z.number()
    })),

    sub_total: z.number(),
    discount: z.number().default(0),

    tax_percentage: z.number().default(0),

    total: z.number(),

    notes: z.string().optional(),

    status: z.enum(["PENDING", "PAID", "UNPAID", "CANCEL", "PARTIALLY_PAID", "OVERDUE"]),

    invoice_category: z.enum(["RETAIL", "WHOLESALE"]).default("RETAIL"),

    payment_method: z.enum(["MTN_MONEY", "ORANGE_MONEY", "BANK_TRANSFER", "CASH", "CHEQUE", "CREDIT"]).optional(),

    delivery_status: z.enum(["PENDING", "DELIVERED", "SHIPPED", "CANCELLED"]).default("PENDING"),
    delivery_cost: z.number().default(0),
    delivery_driver: z.string().optional(),
    delivery_notes: z.string().optional(),

    design_template: z.enum(["clean", "professional", "creative", "minimalist", "modern"]).default("clean"),

});
