import z from "zod";


export const authSchema = z.object({
    email: z.email("invalidEmail").min(0, "emailRequired"),
    password: z.string().min(6, "passwordMinLength"),
    name: z.string().min(0, "nameRequired").optional(),
});