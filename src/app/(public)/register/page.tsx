import type { Metadata } from 'next'
import { Register } from './Register'

export const metadata: Metadata = {
    title: 'Register Page',
    description: ''
}

export default function Page() {
    return <Register />
}
