"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { signIn } from "next-auth/react"
export default function LoginPage() {
  return (
 <Card className="max-w-sm min-w-xs lg:min-w-sm">
    <CardHeader>
        <CardTitle className="text-2xl font-bold">Login</CardTitle>
        <CardDescription>Please log in using your GitHub account.</CardDescription>
    </CardHeader>
    <CardContent>
      <form 
      action={async (formData) => {
      
      await signIn("github", {
        email: formData.get("email"),
        password: formData.get("password"),
      });

        const email = formData.get("email");
        const password = formData.get("password");

        if (!email || !password) {
          return;
        }

        // Perform login logic here
      }}
      >
       <div className="mb-4">
        <Label htmlFor="email">Email:</Label>
        <Input type="email" id="email" name="email" placeholder="hello@example.com" required />
       </div>
       <div className="mb-4">
        <Label htmlFor="password">Password:</Label>
        <Input type="password" id="password" name="password" placeholder="••••••••" required />
       </div>
       <button type="submit" className="w-full bg-black text-white py-2 rounded">Log In</button>
      </form>
    </CardContent>
 </Card>
  )
}
