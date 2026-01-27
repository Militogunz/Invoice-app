import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { auth, signOut } from "@/lib/auth";
import getAvatarName from "@/lib/getAvatarName";
import { ChevronDown } from "lucide-react";
import UserProfile from "./UserProfile"

interface IUserProfileDropDown {
    isFullName: boolean;
    isArrowUp: boolean;
}
export default async function UserProfileDropDown({ isFullName, isArrowUp }: IUserProfileDropDown) {
    const session = await auth();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer">
                    <Avatar className="border size-9 bg-neutral-300 cursor-pointer">
                        <AvatarImage src={session?.user.image as string} />
                        <AvatarFallback>
                            DS
                            <span className="sr-only">
                                
                                {getAvatarName(
                                    session?.user.firstName as string,
                                    session?.user.secondName as string,
                                )}
                            </span>
                        </AvatarFallback>
                    </Avatar>
                    {isFullName && (
                        <div>
                            <p className="text-ellipsis line-clamp-1 font-medium">
                                <span>
                                        {session?.user.firstName}
                                    </span>
                                    {" "}
                                    <span>
                                        {session?.user.secondName}
                                    </span>
                                </p>
                            </div>
                        )
                    }
                    {
                        isArrowUp && <ChevronDown className="transition-all ml-auto" />
                    }


                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full min-w-[250px]">
                <DropdownMenuLabel> My Account </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {/**user profile */}
                <UserProfile />

                <DropdownMenuItem onClick={async () => {
                    "use server"
                    await signOut()
                }}
                    className="bg-rose-50 text-red-500 hover:bg-red-100 font-medium cursor-pointer">
                    LogOut
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}