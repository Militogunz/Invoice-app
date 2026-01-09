"use client"

import { useCart } from "@/contexts/CartContext"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CurrencyCode } from "@/lib/utils"

export function CurrencySelector() {
  const { currency, setCurrency } = useCart()

  return (
    <Select value={currency} onValueChange={(value) => setCurrency(value as CurrencyCode)}>
      <SelectTrigger className="w-[100px] bg-white/10 text-white border-white/20">
        <SelectValue placeholder="Currency" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="XAF">XAF (FCFA)</SelectItem>
        <SelectItem value="USD">USD ($)</SelectItem>
        <SelectItem value="EUR">EUR (€)</SelectItem>
      </SelectContent>
    </Select>
  )
}
