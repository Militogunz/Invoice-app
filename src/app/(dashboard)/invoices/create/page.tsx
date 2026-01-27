"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Minus, Plus, ShoppingCart, Loader2 } from "lucide-react"
import toast from "react-hot-toast"

interface Book {
  _id: string
  title: string
  author: string
  price: number
  category: string
  image: string
}

interface CartItem extends Book {
  quantity: number
}

export default function CreateInvoicePage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [books, setBooks] = useState<Book[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Fetch books on mount (mocking the fetch for now as we haven't made an API for it, 
  // but we can query the DB directly in a server component or create an API route. 
  // For simplicity, let's create a quick server action or API route for books. 
  // Wait, I can just make this a client component that calls an API. 
  // I need to create the book list API. Or I can just hardcode them here matching the seed 
  // if I don't want to create another API route yet, but the user asked for DB storage.
  // Let's assume I'll add an API route for books next.
  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      // We need an API route to get books. I'll create it next.
      const res = await fetch("/api/books")
      if (res.ok) {
        const data = await res.json()
        setBooks(data)
      }
    } catch (error) {
      console.error("Failed to fetch books", error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = (book: Book) => {
    setCart(prev => {
      const existing = prev.find(item => item._id === book._id)
      if (existing) {
        return prev.map(item =>
          item._id === book._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...book, quantity: 1 }]
    })
    toast.success(`Added ${book.title} to cart`)
  }

  const removeFromCart = (bookId: string) => {
    setCart(prev => prev.filter(item => item._id !== bookId))
  }

  const updateQuantity = (bookId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item._id === bookId) {
        const newQuantity = item.quantity + delta
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
      }
      return item
    }))
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handlePurchase = async () => {
    if (!session?.user) return
    setSubmitting(true)

    try {
      const response = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(item => ({
            item_name: item.title,
            quantity: item.quantity,
            price: item.price,
            total: item.price * item.quantity
          })),
          sub_total: totalAmount,
          total: totalAmount, // Tax calculation could go here
        }),
      })

      if (!response.ok) throw new Error("Failed to create invoice")

      const invoice = await response.json()
      toast.success("Purchase successful!")
      router.push(`/dashboard/invoices/${invoice._id}`)
    } catch (error) {
      toast.error("Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin h-8 w-8" /></div>

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <h1 className="text-3xl font-bold mb-8">Purchase Textbooks</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Books Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {books.map((book) => (
            <Card key={book._id} className="flex flex-col">
              <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center text-gray-400">
                {/* Placeholder for book image if valid URL not provided */}
                <span className="text-4xl">📚</span>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{book.title}</CardTitle>
                    <CardDescription>{book.author}</CardDescription>
                  </div>
                  <Badge variant="secondary">${book.price}</Badge>
                </div>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button onClick={() => addToCart(book)} className="w-full">
                  <Plus className="h-4 w-4 mr-2" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Cart Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" /> Your Cart
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500 py-4">Your cart is empty</p>
              ) : (
                cart.map(item => (
                  <div key={item._id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-sm truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">${item.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item._id, -1)}>
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item._id, 1)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))
              )}

              {cart.length > 0 && (
                <div className="pt-4 border-t">
                  <div className="flex justify-between text-lg font-bold mb-4">
                    <span>Total</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <Button
                    className="w-full text-lg py-6"
                    onClick={handlePurchase}
                    disabled={submitting}
                  >
                    {submitting ? <Loader2 className="animate-spin mr-2" /> : null}
                    Checkout
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
