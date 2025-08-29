"use client"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

interface SignOutProps {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  className?: string
}

export default function SignOut({ variant = "outline", className }: SignOutProps) {
  const handleSignOut = async () => {
    await signOut({ 
      callbackUrl: "/login",
      redirect: true 
    })
  }

  return (
    <Button 
      onClick={handleSignOut} 
      variant={variant}
      className={className}
    >
      Sign Out
    </Button>
  )
}
