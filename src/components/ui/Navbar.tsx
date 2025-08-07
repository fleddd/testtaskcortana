"use client"

import { PAGES } from "@/config/pages-url.config"
import { Button } from "@mantine/core"
import { useTranslations } from "next-intl"
import Link from "next/link"

export function Navbar({ toggle }: {
    toggle: () => void
}) {
    const onClick = () => toggle()
    const t = useTranslations('DashboardLayout');
    return (
        <div className="flex flex-col items-start gap-2">
            <Button component={Link} href={PAGES.DASHBOARD} size="compact-xl" variant="transparent" onClick={onClick}>{t("dashboardNav")}</Button>
            <Button component={Link} href={PAGES.PROFILE} size="compact-xl" variant="transparent" onClick={onClick}>{t("profileNav")}</Button>
            <Button component={Link} href={PAGES.PRODUCTS} size="compact-xl" variant="transparent" onClick={onClick}>{t("productsNav")}</Button>
        </div >
    )
}
