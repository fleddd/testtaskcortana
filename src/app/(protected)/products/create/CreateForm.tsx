'use client'
import { createProductAction } from "@/services/actions/product.actions"
import { CreateProductRequest } from "@/types"
import { InputWrapper, Input, Textarea, Button } from "@mantine/core"
import { useForm } from "react-hook-form"
import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { PAGES } from "@/config/pages-url.config"
import { useTranslations } from "next-intl"

export function CreateForm() {
    const t = useTranslations("CreateProductPage")
    const { register, handleSubmit, reset } = useForm<CreateProductRequest>()
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const onSubmit = (data: CreateProductRequest) => {
        const formData = new FormData()
        formData.append("name", data.name!)
        formData.append("price", data.price!.toString())
        formData.append("description", data.description ?? "")

        startTransition(async () => {
            await createProductAction(formData)
            reset()
            router.push(PAGES.PRODUCTS)
        })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <InputWrapper label={t("nameLabel")} required>
                <Input
                    {...register("name", { required: true })}
                    placeholder={t("namePlaceholder")}
                />
            </InputWrapper>

            <InputWrapper label={t("priceLabel")} required>
                <Input
                    {...register("price", { required: true, valueAsNumber: true })}
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                />
            </InputWrapper>

            <Textarea
                {...register("description")}
                label={t("descriptionLabel")}
                placeholder={t("descriptionPlaceholder")}
                rows={4}
            />

            <Button type="submit" fullWidth loading={isPending}>
                {t("createButton")}
            </Button>

        </form>
    )
}
