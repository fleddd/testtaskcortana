import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: ''
}

export default async function Page() {
  const t = await getTranslations('DashboardPage')
  return (
    <div className='w-full flex items-center flex-col justify-center p-2'>
      <h1 className='text-xl font-semibold'>{t("title")}</h1>
      <p className='max-sm:text-sm text-center'>{t("description")}</p>
    </div>
  )
}
