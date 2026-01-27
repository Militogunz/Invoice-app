
//component for protected page
export { auth } from "@/lib/auth";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

//dashboard
export async function ProtectedPage(){
    const session = await auth()

    if(!session){
        redirect("/login")
    }

    return (
        <></>
    )
}

//component for unprotected page
//login
//landing
export async function UnprotectedPage(){
    const session = await auth()

    if(session){
        if(!session.user.firstName || !session.user.secondName || !session.user.currency){
           redirect("/onboarding")
        }else {
            
        }
        redirect('/dashboard')
    }
    return <></>

}