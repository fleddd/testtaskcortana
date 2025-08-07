"use client"
import { AppShell, Burger, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { PropsWithChildren } from 'react'
import { Navbar } from '../ui/Navbar';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useTranslations } from 'next-intl';

export default function HomeLayout({ children }: PropsWithChildren<unknown>) {
    const [opened, { toggle }] = useDisclosure();
    const t = useTranslations('DashboardLayout');

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{
                width: 200,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}

        >
            <AppShell.Header className={`flex items-center justify-between`} p={"sm"} bg={"gray.1"}>
                <Burger
                    opened={opened}
                    onClick={toggle}
                    hiddenFrom="sm"
                    size="sm"
                />
                <div className={`grow flex items-center justify-between mx-3`}>
                    <h1 className='text-xs font-bold'>{t('headerTitle')}</h1>
                    <LanguageSwitcher />
                </div>
            </AppShell.Header>

            <AppShell.Navbar bg={"gray.0"}>
                <Navbar toggle={toggle} />
            </AppShell.Navbar>


            <AppShell.Main className='flex'>{children}</AppShell.Main>
        </AppShell >
    );
}
