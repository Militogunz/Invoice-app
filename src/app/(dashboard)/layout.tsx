import { ProtectedPage } from "@/components/CheckAuth";
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "./_component/Dashboardsidebar";
import UserProfileDropDown from "./_component/Userprofiledropdown";
import DashboardHeader from "./_component/DashboardHeader";
import { Suspense } from "react";
import { CartProvider } from "@/contexts/CartContext";



export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <CartProvider>
        {/**sidebar**/}
        <DashboardSidebar>
          <UserProfileDropDown
            isFullName
            isArrowUp
          />
        </DashboardSidebar>


        <main className="w-full">
          <DashboardHeader />
          <Suspense fallback={<div>Loading...</div>}>
            {children}
          </Suspense>
          <ProtectedPage />

        </main>
      </CartProvider>
    </SidebarProvider>

  )
}
