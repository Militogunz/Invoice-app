
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

import CreateEditInvoice from "../../_component/createEditInvoice";
import Link from "next/link";
import { auth } from "@/lib/auth";




export default async function InvoiceCreate() {
   const session = await auth()

    return (
        <div className="p-4">
            <div className="flex items-center  gap-4">
                <Link href={"/invoice"} className={buttonVariants({ size : 'icon'})}>
                    <ArrowLeft />
                </Link>
                <h1 className="text-xj font-semibold">Create Invoice</h1>

            </div>
            <CreateEditInvoice
            user={session?.user} />
        </div>
    )
}