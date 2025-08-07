import HomeLayout from '@/components/layouts/HomeLayout'
import { type PropsWithChildren } from 'react'

export default function Layout({ children }: PropsWithChildren<unknown>) {
    return (
        <HomeLayout>
            {children}
        </HomeLayout>
    )
}
