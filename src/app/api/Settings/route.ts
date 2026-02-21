import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import SettingModel from "@/models/Settings.model";
import { auth } from "@/lib/auth";


//create and update
export async function POST(request: NextRequest) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json({
                message: "Unauthorised access"
            }, {
                status: 401
            })
        }

        const { logo, signature, businessDetails } = await request.json()

        await connectDB()

        const setting = await SettingModel.findOne({ userId: session.user.id })


        const payload = {
            userId: session.user.id,
            ...(logo && { invoiceLogo: logo }),
            ...(signature && { signature: signature }),
            ...(businessDetails && {
                businessName: businessDetails.businessName,
                businessAddress: businessDetails.businessAddress,
                businessEmail: businessDetails.businessEmail,
                currency: businessDetails.currency
            })

        }

        //update the document
        if (setting) {
            const udateSetting = await SettingModel.findByIdAndUpdate(setting._id, payload)
            return NextResponse.json({
                message: "Settings updated successfully"
            })
        }

        //create the document
        const createSetting = await SettingModel.create(payload)
        return NextResponse.json({
            message: "Settings updated successfully"
        })


    } catch (error: unknown) {
        console.error("Error updating settings:", error)
        return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
    }

}

//get
export async function GET(request: NextRequest) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json({
                message: "Unauthorised access"
            }, {
                status: 401
            }
            );
        }

        const fetData = await SettingModel.findOne({ userId: session.user.id })

        return NextResponse.json({
            message: "Success",
            data: fetData
        })
    } catch (error: unknown) {
        console.error("Error fetching settings:", error)
        return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
    }
}
