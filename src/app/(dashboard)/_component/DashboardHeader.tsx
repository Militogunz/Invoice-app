import { auth } from "@/lib/auth"
import UserProfileDropDown from "./Userprofiledropdown"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { CartComponent } from "@/components/CartComponent"

import { CurrencySelector } from "@/components/CurrencySelector"
import { ModeToggle } from "@/components/mode-toggle"

export default async function DashboardHeader() {
  const session = await auth()
  return (
    <header className="sticky top-0 h-16 w-full border-b backdrop-blur-3xl flex items-center px-4 z-50">
      <SidebarTrigger />
      <div className="ml-4">
        Welcome <span className="font-semibold">
          <span>{session?.user.firstName ?? "-"}</span>
          {" "}
          <span>{session?.user.secondName ?? "-"}</span>
        </span>
      </div>
      <div className="ml-auto w-fit flex items-center gap-4">
        <ModeToggle />
        <CurrencySelector />
        <CartComponent />
        <UserProfileDropDown
          isArrowUp={false}
          isFullName={false}
        />
      </div>
    </header>
  )
}