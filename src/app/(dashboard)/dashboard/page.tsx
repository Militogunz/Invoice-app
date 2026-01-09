"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/CartContext"
import { formatCurrency } from "@/lib/utils"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface Book {
  _id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  image: string;
}

export default function DashboardPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { addToCart, formatPrice } = useCart()

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch('/api/books')
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.details || errorData.error || `HTTP error! status: ${response.status}`);
        }
        const data = await response.json()

        if (Array.isArray(data)) {
          setBooks(data)
        } else {
          console.error("API did not return an array:", data)
          setBooks([])
        }
      } catch (error) {
        console.error("Failed to fetch books", error)
        setBooks([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchBooks()
  }, [])

  if (isLoading) {
    return <div className="p-8 text-center">Loading bookstore...</div>
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Book Store</h1>
        <p className="text-gray-500">Explore our collection of premium educational resources.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {books.map((book) => (
          <Card key={book._id} className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-64 w-full bg-gray-100">
              {/* 
                  Using placeholder image logic if image path assumes public folder structure.
                  In production, ensure these images exist in /public/books/ 
               */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-50">
                {book.image ? (
                  <div className="w-full h-full relative">
                    {/* Fallback to simple div if Image fails or for simple placeholder */}
                    <div className="w-full h-full flex items-center justify-center bg-indigo-50 text-indigo-200 text-6xl font-bold select-none">
                      {book.title.charAt(0)}
                    </div>
                  </div>
                ) : (
                  <span>No Image</span>
                )}
              </div>
            </div>
            <CardHeader>
              <div className="flex justify-between items-start gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide">{book.category}</p>
                  <CardTitle className="text-xl line-clamp-2 leading-tight">{book.title}</CardTitle>
                </div>
              </div>
              <p className="text-sm text-gray-500 font-medium">by {book.author}</p>
            </CardHeader>
            <CardContent className="flex-1">
              {/* Description or other details could go here */}
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t pt-4 bg-gray-50/50">
              <span className="text-2xl font-bold text-gray-900">{formatPrice(book.price)}</span>
              <Button onClick={() => addToCart({
                _id: book._id,
                title: book.title,
                price: book.price,
                image: book.image
              })}>
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
