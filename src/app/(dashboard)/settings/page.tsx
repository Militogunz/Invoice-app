'use client'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import imabase64 from "@/lib/imagebase64";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

type TSignatureData = {
    name: string;
    image: string;
};

type TBusinessDetails = {
    businessName: string;
    businessAddress: string;
    businessEmail: string;
    currency: string;
};

export default function Settingspage() {
    const [logo, setLogo] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [signatureData, setSignatureData] = useState<TSignatureData>({
        name: "",
        image: "",
    });
    const [businessDetails, setBusinessDetails] = useState<TBusinessDetails>({
        businessName: "",
        businessAddress: "",
        businessEmail: "",
        currency: "XAF"
    });

    const onChangeSignature = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setSignatureData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const onChangeBusinessDetails = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setBusinessDetails((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSignatureImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files || files.length <= 0) return
        const file = files[0]
        const image = await imabase64(file)
        setSignatureData((prev) => ({
            ...prev,
            image: image as string
        }))
    }

    //handle on change logo
    const handleOnChangeLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files || files.length <= 0) return
        const file = files[0]
        const image = await imabase64(file)
        setLogo(image as string)
    }

    const fetchData = async () => {
        try {
            const response = await fetch('/api/settings')
            if (response.status === 200) {
                const responseData = await response.json()
                const data = responseData?.data || {};

                if (data.invoiceLogo) setLogo(data.invoiceLogo)
                if (data.signature) setSignatureData(data.signature)

                setBusinessDetails({
                    businessName: data.businessName || "",
                    businessAddress: data.businessAddress || "",
                    businessEmail: data.businessEmail || "",
                    currency: data.currency || "XAF"
                })
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData();
    }, [])

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, data: Record<string, unknown>) => {
        e.preventDefault()
        try {
            setIsLoading(true)
            const response = await fetch("/api/settings", {
                method: 'POST',
                body: JSON.stringify(data)
            })

            if (response.status === 200) {
                toast.success("Settings updated Successfully")
                fetchData();
            } else {
                toast.error("Failed to update settings")
            }
        } catch (error) {
            toast.error("something went wrong")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="p-4 max-w-3xl mx-auto">
            <Toaster />
            <div className="mb-6">
                <h1 className="font-bold text-2xl">Settings</h1>
                <p className="text-muted-foreground">Manage your invoice generation settings</p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-2">

                {/* Business Profile */}
                <AccordionItem value="business-profile" className="border rounded-lg px-4">
                    <AccordionTrigger className="font-semibold text-base py-4 hover:no-underline">
                        Business Profile
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                        <form className="grid gap-4" onSubmit={(e) => handleSubmit(e, { businessDetails })}>
                            <div className="grid gap-2">
                                <Label htmlFor="businessName">Business Name</Label>
                                <Input
                                    id="businessName"
                                    name="businessName"
                                    value={businessDetails.businessName}
                                    onChange={onChangeBusinessDetails}
                                    placeholder="Acme Corp"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="businessEmail">Business Email</Label>
                                <Input
                                    id="businessEmail"
                                    name="businessEmail"
                                    value={businessDetails.businessEmail}
                                    onChange={onChangeBusinessDetails}
                                    placeholder="contact@acme.com"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="businessAddress">Business Address</Label>
                                <Input
                                    id="businessAddress"
                                    name="businessAddress"
                                    value={businessDetails.businessAddress}
                                    onChange={onChangeBusinessDetails}
                                    placeholder="123 Main St, City, Country"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="currency">Currency</Label>
                                <Input
                                    id="currency"
                                    name="currency"
                                    value={businessDetails.currency}
                                    onChange={onChangeBusinessDetails}
                                    placeholder="XAF"
                                />
                            </div>
                            <Button type="submit" disabled={isLoading} className="w-fit mt-2">
                                {isLoading ? "Saving..." : "Save Changes"}
                            </Button>
                        </form>
                    </AccordionContent>
                </AccordionItem>

                {/* Invoice Logo */}
                <AccordionItem value="invoice-logo" className="border rounded-lg px-4">
                    <AccordionTrigger className="font-semibold text-base py-4 hover:no-underline">
                        Invoice Logo
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                        <form className="grid gap-4" onSubmit={(e) => handleSubmit(e, { logo })}>
                            <div className="grid gap-2">
                                <Label>Upload Logo</Label>
                                <div className="flex flex-col gap-4">
                                    <div className="w-full max-w-xs">
                                        {logo ? (
                                            <img
                                                className="aspect-square h-32 border-2 border-dotted rounded-lg object-contain p-2"
                                                src={logo}
                                                alt="Invoice Logo"
                                            />
                                        ) : (
                                            <div className="aspect-video h-32 border-2 border-dotted rounded-lg flex justify-center items-center bg-muted/20">
                                                <p className="text-sm text-muted-foreground">No logo uploaded</p>
                                            </div>
                                        )}
                                    </div>
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        className="max-w-sm"
                                        onChange={handleOnChangeLogo}
                                    />
                                </div>
                            </div>
                            <Button type="submit" disabled={isLoading} className="w-fit">
                                {isLoading ? "Uploading..." : "Upload Logo"}
                            </Button>
                        </form>
                    </AccordionContent>
                </AccordionItem>

                {/* Invoice Signature */}
                <AccordionItem value="invoice-signature" className="border rounded-lg px-4">
                    <AccordionTrigger className="font-semibold text-base py-4 hover:no-underline">
                        Invoice Signature
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">
                        <form className="grid gap-4" onSubmit={(e) => handleSubmit(e, { signature: signatureData })}>
                            <div className="grid gap-2">
                                <Label htmlFor="signatureName">Signatory Name</Label>
                                <Input
                                    id="signatureName"
                                    name="name"
                                    placeholder="John Doe"
                                    value={signatureData.name}
                                    onChange={onChangeSignature}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Signature Image</Label>
                                <div className="flex flex-col gap-4">
                                    <div className="w-full max-w-xs">
                                        {signatureData.image ? (
                                            <img
                                                className="aspect-square h-32 border-2 border-dotted rounded-lg object-contain p-2"
                                                src={signatureData.image}
                                                alt="Signature"
                                            />
                                        ) : (
                                            <div className="aspect-video h-32 border-2 border-dotted rounded-lg flex justify-center items-center bg-muted/20">
                                                <p className="text-sm text-muted-foreground">No signature uploaded</p>
                                            </div>
                                        )}
                                    </div>
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        className="max-w-sm"
                                        onChange={handleSignatureImage}
                                    />
                                </div>
                            </div>
                            <Button type="submit" disabled={isLoading} className="w-fit">
                                {isLoading ? "Saving..." : "Save Signature"}
                            </Button>
                        </form>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}
