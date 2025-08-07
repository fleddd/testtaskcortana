"use client"
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type PropsWithChildren } from 'react'
import { NextIntlClientProvider } from 'next-intl'

type ProvidersProps = PropsWithChildren<{
    locale: string
    messages: Record<string, any>
}>
export default function Providers({ children, locale, messages }: ProvidersProps) {
    const [client] = useState(new QueryClient())

    return (
        <QueryClientProvider client={client}>
            <MantineProvider>
                <NextIntlClientProvider locale={locale} messages={messages} timeZone="Europe/Kiev">
                    <Notifications autoClose={3000} position="top-right" />
                    {children}
                </NextIntlClientProvider>
            </MantineProvider>
        </QueryClientProvider>
    )
}
