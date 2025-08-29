import { requireAuth } from "@/lib/auth-utils"

export default async function DashboardPage() {
  const session = await requireAuth()

  return (
    <div>
      Dashboard
    </div>
  )
}
