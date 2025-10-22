import Z from "zod";

export const onboardingSchema = Z.object({
    firstName: Z.
    string()
    .min(3, { message: "first name is required" })
    .max(50, { message: "First Name max 50 characters" }),
   lastName: Z
    .string()
    .min(3, { message: "last name is required" })
    .max(50, { message: "last Name max 50 characters" }),
    currency : Z.string({ message : "Select Currency"}).optional()
});
