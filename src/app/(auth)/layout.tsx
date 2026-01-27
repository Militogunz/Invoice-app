import { UnprotectedPage } from "@/components/CheckAuth";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="flex items-center justify-center min-h-dvh h-dvh overflow-auto relative p-4">
            <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
           
           <div className="z-10 relative">
               {children}
           </div>
           <UnprotectedPage/>
        </main>
    )
}
