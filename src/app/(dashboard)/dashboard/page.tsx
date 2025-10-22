import { Button } from "@/components/ui/button"
import { signOut } from "@/lib/auth"
import { requireAuth } from "@/lib/auth-utils"

export default async function DashboardPage() {
  const session = await requireAuth()

  return (
    <div>
      Dashboard
    <Button onClick={async()=>{
      "use server"
      await signOut()
    }}>
      LogOut
    </Button>
    </div>
  )
}
