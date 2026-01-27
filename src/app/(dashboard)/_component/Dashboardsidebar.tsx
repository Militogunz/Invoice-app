'use client'
import Logo from "@/components/logo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { BookAIcon, LayoutDashboardIcon, PlusIcon, Shield } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { use } from "react";



export default function DashboardSidebar({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    return (
        <Sidebar>
            <SidebarHeader className="p-2">
                <Logo />
            </SidebarHeader>
            <SidebarContent className="p-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href={"/dashboard"} className={cn(pathname === "/dashboard" && "bg-white-100")}>
                                <LayoutDashboardIcon />
                                <span>Dashboard</span>
                            </Link>
                        </SidebarMenuButton>

                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href={"/invoice"} className={cn(pathname === "/invoice" && "bg-white-400")}>
                                <BookAIcon />
                                <span>Invoice</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href={"/invoices/new"} className={cn(pathname === "/invoices/new" && "bg-white-400")}>
                                <PlusIcon />
                                <span className="font-semibold text-mg">Create Invoice</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href={"/admin"} className={cn(pathname === "/admin" && "bg-white-400")}>
                                <Shield />
                                <span>Admin</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href={"/settings"}
                                className={cn(pathname === "/settings" && "bg-white-400")}>
                                <BookAIcon />
                                <span>Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>

                {children}

            </SidebarFooter>
        </Sidebar>
    )
}