"use client";
import { PAGES } from "@/config/pages-url.config";
import { Button } from "@mantine/core";
import { useTranslations } from "next-intl";
import Link from "next/link";

export function PublicPage() {
    const t = useTranslations('PublicPage');

    return (
        <div className="min-h-dvh flex items-center justify-center flex-col p-5 gap-10">
            <h1 className="text-center text-2xl font-bold">
                {t('title')}
            </h1>
            <div className="flex gap-4">
                <Link href={PAGES.LOGIN}>
                    <Button variant="outline" className="w-full">
                        {t('loginButton')}
                    </Button>
                </Link>
                <Link href={PAGES.REGISTER}>
                    <Button variant="outline" className="w-full">
                        {t('registerButton')}
                    </Button>
                </Link>
            </div>
        </div>
    )
}
