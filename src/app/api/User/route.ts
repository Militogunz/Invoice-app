import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/connectDB";
import UserModel from "@/models/user.models";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request : NextRequest){
    try{
         const { firstName, lastName, currency } = await request.json() 

         const session = await auth()

         if(!session){
            return NextResponse.json({
                message : "Unauthorised access"
            },{
                status : 401
            })
         }
         //function connect ton db
         await connectDB()
const userDetails = await UserModel.findByIdAndUpdate(session.user?.id,{
      firstName,
      lastName,
      currency
})

return NextResponse.json({
    message : "User updated successfully",
    // data : userDetails  optional
})

        } catch (error: unknown) {
                console.error("Error updating user details:", error)
                const message = (error instanceof Error) ? error.message : String(error)
                return NextResponse.json({
                 message : message || "Something went wrong"
             })
        }




}