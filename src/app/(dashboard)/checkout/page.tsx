"use client"

import { useCart } from "@/contexts/CartContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { formatCurrency } from "@/lib/utils"

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart, formatPrice, currency, convertPrice } = useCart()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("mtn")

  const taxUSD = totalPrice * 0.1 // Mock 10% tax in USD
  const totalUSD = totalPrice + taxUSD

  const handlePayment = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Save order details to local storage to display on invoice page
    const orderDetails = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toISOString(),
      items: cart,
      subtotalUSD: totalPrice,
      taxUSD: taxUSD,
      totalUSD: totalUSD,
      currency: currency,
      paymentMethod: paymentMethod,
      // Store conversion rate used at time of purchase if needed, 
      // but for now we'll just store the currency code and rely on utils
    }
    localStorage.setItem('lastOrder', JSON.stringify(orderDetails))

    clearCart()
    router.push('/invoice/generated')
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
        <Link href="/dashboard">
          <Button>Browse Books</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <input className="w-full p-2 border rounded-md" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <input className="w-full p-2 border rounded-md" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <input className="w-full p-2 border rounded-md" placeholder="123 Main St" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>City</Label>
                  <input className="w-full p-2 border rounded-md" placeholder="New York" />
                </div>
                <div className="space-y-2">
                  <Label>Zip Code</Label>
                  <input className="w-full p-2 border rounded-md" placeholder="10001" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                <div className="flex items-center space-x-2 border p-4 rounded-md cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="mtn" id="mtn" />
                  <Label htmlFor="mtn" className="flex-1 cursor-pointer font-medium">MTN Mobile Money</Label>
                  <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded">MoMo</span>
                </div>
                <div className="flex items-center space-x-2 border p-4 rounded-md cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="orange" id="orange" />
                  <Label htmlFor="orange" className="flex-1 cursor-pointer font-medium">Orange Mobile Money</Label>
                  <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">OM</span>
                </div>
                <div className="flex items-center space-x-2 border p-4 rounded-md cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer font-medium">Credit / Debit Card</Label>
                  <span className="text-xs text-gray-500">Visa/Mastercard</span>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {cart.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.quantity} x {item.title}</span>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (10%)</span>
                  <span>{formatPrice(taxUSD)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                  <span>Total</span>
                  <span>{formatPrice(totalUSD)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full text-lg py-6"
                onClick={handlePayment}
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : `Pay ${formatPrice(totalUSD)}`}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
