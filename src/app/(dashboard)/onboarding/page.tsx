'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select";
import { currencyOption } from "@/lib/utils";
import { onboardingSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

export default function OnboardingPage() {
    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof onboardingSchema>>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            currency: "Frs"
        },
    });
     const [isLoading,setIsLoading] = useState<boolean>(false);
     const router = useRouter();
     const onSubmit = async (data : z.infer<typeof onboardingSchema>)=>{
      try {
        setIsLoading(true)
     const response = await fetch('/api/user',{
        method : "put",
        body : JSON.stringify(data)
     })
    const responseData = await response.json()

    if(response.status === 200){
    router.push("/dashboard")
    }

      }catch (error) {
        console.log(error)
      }finally{
        setIsLoading(false)
      }
     }
    return (
        <div className="flex justify-center items-center flex-color min-h-dvh h-dvh overflow-auto relative p-4">
            <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
            <Card className="min-w-xs lg:min-w-sm w-full max-w-sm relative z-10">
                <CardHeader>
                    <CardTitle>You are almost finished</CardTitle>
                    <CardDescription>Enter your information to create an accounr</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid gap-4">
                            <Label>First Name</Label>
                            <Input
                                placeholder=" Denning"
                                type="text" 
                                {...register("firstName", { required: true })}
                                disabled={isLoading}
                            />
                             {
                                errors.firstName && (
                                <p className="text-xs text-red-500">
                                    {errors.firstName?.message}
                                </p>
                                )
                        }
                        </div>
                        <div className="grid gap-2">
                            <Label>Last Name</Label>
                            <Input
                                placeholder="Smith"
                                type="text"
                                 {...register("lastName", { required: true })}
                            />
                             {
                                errors.lastName && (
                                <p className="text-xs text-red-500">
                                    {errors.lastName?.message}
                                </p>
                                )
                        }
                        </div>
                        <div className="grid gap-2">
                            <Label> Select Currency</Label>
                            
                            <Select
                            defaultValue="Frs"
                            {...register("currency")}
                            >
                                <SelectTrigger className="w-full"> 
                                    <SelectValue placeholder="Select a currency" />
                                </SelectTrigger>
                                <SelectContent>
                                    {
                                        Object.keys(currencyOption).map((item: string, index: number) => {
                                            return (
                                                <SelectItem key={item} value={item}>{item}</SelectItem>
                                            )
                                        })
                                    }

                                </SelectContent>
                            </Select>
                        </div>
                        <Button onClick={() => router.push('/dashboard')} 
                        disabled={isLoading} >
                            {
                                isLoading ? "Please wait.." : "Finish onboarding"
                            }
                            
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}