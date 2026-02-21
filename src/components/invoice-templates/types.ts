export type Address = {
  name: string
  email?: string
  address1?: string
  address2?: string
  address3?: string
}

export type InvoiceItem = {
  item_name: string
  quantity: number
  price: number
  total: number
}

export type Signature = {
  image?: string
  name?: string
}

export type Invoice = {
  logo?: string
  invoice_no?: string
  invoice_date: string | number | Date
  due_date: string | number | Date
  to: Address
  from: Address
  items: InvoiceItem[]
  sub_total: number
  tax_percentage: number
  discount: number
  delivery_cost: number
  total: number
  notes?: string
  signature?: Signature
  status?: string
  currency?: string
}
