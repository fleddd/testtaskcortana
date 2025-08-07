import { AuthForm } from "@/types";
import { authSchema } from "@/utils/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function useFormAuth() {
    const form = useForm<AuthForm>({
        defaultValues: {
            email: '',
            password: '',
            name: '',
        },
        mode: 'onSubmit',
        resolver: zodResolver(authSchema)
    });

    return form
}
