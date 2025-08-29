import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function Home() {
  const session = await auth()
  
  // If user is authenticated, redirect to dashboard
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Invoice Generator
        </h1>
        <p className="text-gray-600 mb-8">
          Create professional invoices quickly and easily
        </p>
        <div className="space-y-4">
          <Link href="/login">
            <Button className="w-full">
              Get Started
            </Button>
          </Link>
          <p className="text-sm text-gray-500">
            Sign in to access your dashboard
          </p>
        </div>
      </div>
    </div>
  )
}