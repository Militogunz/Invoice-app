import { Dialog, DialogHeader, DialogTitle, DialogTrigger, DialogContent, DialogDescription } from "@/components/ui/dialog";

import { auth } from "@/lib/auth";
import UserEditProfile from "./UserEditProfile";



export default async function UserProfile() {
    const session = await auth();
    return (
        <Dialog>
            <DialogTrigger className="w-full text-left px-2 py-1 cursor-pointer hover:bg-muted-foreground/7">
                User Profile
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>User Profile</DialogTitle>
                    <DialogDescription>View and edit your profile information.</DialogDescription>

                </DialogHeader>
                {/**user profile display and editor */}
                <UserEditProfile
                    firstName={session?.user.firstName}
                    lastName={session?.user.secondName}
                    email={session?.user.email}
                    currency={session?.user.currency}
                />
            </DialogContent>
        </Dialog>


    )
}