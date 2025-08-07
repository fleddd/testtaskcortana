"use client";
import { authService } from "@/services/auth.service";
import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export function LogoutButton() {
    const t = useTranslations('ProfilePage');
    const router = useRouter()
    const { mutate, isPending } = useMutation({
        mutationFn: authService.logout,
        onSuccess: () => {
            notifications.show({
                title: t('logoutSuccessTitle'),
                message: t('logoutSuccessMessage'),
            })
            router.replace('/')
        },
    })

    const onClick = () => {
        mutate()
    };

    return (
        <Button onClick={onClick} loading={isPending} color="red">
            {t("logoutButton")}
        </Button>
    )
}
