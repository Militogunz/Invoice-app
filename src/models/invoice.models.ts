import mongoose from "mongoose";

interface IUserInvoice {
    name: string;
    email: string;
    address1: string;
    address2: string;
    address3: string;
}

interface IItems {
    item_name: string;
    quantity: number;
    price: number;
    total: number;
}

export interface IInvoice {
    _id?: mongoose.Types.ObjectId;
    invoice_no: string;
    invoice_date: Date;
    due_date: Date;
    currency: string;

    //from ( current user )
    from: IUserInvoice;


    //to (client)
    to: IUserInvoice;

    //items
    items: IItems[]

    sub_total: number;
    discount?: number;


    //tax details
    tax_percentage?: number | null

    total: number;

    notes?: string | null;

    status: string;

    invoice_category: string; // "RETAIL" | "WHOLESALE"

    // Wholesale / Delivery Fields
    payment_method?: string;
    delivery_status: string;
    delivery_cost: number;
    delivery_driver?: string;
    delivery_notes?: string;

    design_template?: string; // "clean" | "professional" | "creative" | "minimalist" | "modern"
    logo?: string;
    signature?: {
        name: string;
        image: string;
    };

    createdAt?: Date;
    updatedAt?: Date;

}

const Status = [
    "PENDING",
    "PAID",
    "UNPAID",
    "CANCEL",
    "PARTIALLY_PAID",
    "OVERDUE"
]

const userInvoiceSchema = new mongoose.Schema<IUserInvoice>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    address1: { type: String, required: true },
    address2: { type: String, default: null },
    address3: { type: String, default: null }
}, {
    _id: false
})

const itemsSchema = new mongoose.Schema<IItems>({
    item_name: { type: String, default: null, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    total: { type: Number, required: true }
}, {
    _id: false

})


const InvoiceSchema = new mongoose.Schema<IInvoice>({
    invoice_no: { type: String, required: true },
    invoice_date: { type: Date, required: true },
    due_date: { type: Date, required: true },
    currency: { type: String, required: true },
    from: { type: userInvoiceSchema, required: true },
    to: { type: userInvoiceSchema, required: true },

    items: { type: [itemsSchema], required: true },

    sub_total: { type: Number, required: true },
    discount: { type: Number, default: 0 },

    tax_percentage: { type: Number, default: 0 },

    total: { type: Number, default: 0, required: true },

    notes: { type: String, default: null },

    status: { type: String, enum: Status },

    invoice_category: {
        type: String,
        enum: ["RETAIL", "WHOLESALE"],
        default: "RETAIL"
    },

    // Wholesale / Delivery Fields
    payment_method: {
        type: String,
        enum: ["MTN_MONEY", "ORANGE_MONEY", "BANK_TRANSFER", "CASH", "CHEQUE", "CREDIT"],
        default: null
    },
    delivery_status: {
        type: String,
        enum: ["PENDING", "DELIVERED", "SHIPPED", "CANCELLED"],
        default: "PENDING"
    },
    delivery_cost: { type: Number, default: 0 },
    delivery_driver: { type: String, default: null },
    delivery_notes: { type: String, default: null },

    design_template: {
        type: String,
        enum: ["clean", "professional", "creative", "minimalist", "modern"],
        default: "clean"
    },
    logo: { type: String, default: null },
    signature: {
        name: { type: String, default: null },
        image: { type: String, default: null }
    }

}, {
    timestamps: true
})

const InvoiceModel = mongoose.models.invoice || mongoose.model('invoice', InvoiceSchema)


export default InvoiceModel