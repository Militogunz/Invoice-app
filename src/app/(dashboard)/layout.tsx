import { ProtectedPage } from "@/components/CheckAuth";
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "./_component/Dashboardsidebar";
import UserProfileDropDown from "./_component/Userprofiledreopdown";



export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/**sidebar**/}
      <DashboardSidebar p-2="true" >
        <UserProfileDropDown/>
      </DashboardSidebar>


      <main>
        {children}
        <ProtectedPage />

      </main>
    </SidebarProvider>

  )
}
