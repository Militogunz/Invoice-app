import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Spline from '@splinetool/react-spline/next';

export default async function Home() {
  const session = await auth()

  // If user is authenticated, redirect to dashboard
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black selection:bg-indigo-500 selection:text-white">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Spline
          scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
          className="w-full h-full"
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pointer-events-none">

        <div className="w-full max-w-4xl px-6 text-center pointer-events-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            Invoice <span className="text-indigo-500">Generator</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            The smart way for students and professionals to manage expenses. Purchase textbooks, track orders, and generate beautiful PDF invoices in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/login">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-8 py-6 rounded-full font-semibold transition-all transform hover:scale-105 shadow-xl">
                Get Started
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-8 py-6 rounded-full font-semibold transition-all transform hover:scale-105 shadow-xl">
                Create Account
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 text-gray-500 text-sm animate-bounce">
          Scroll to explore
        </div>
      </div>
    </div>
  )
}
